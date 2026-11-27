import { useEffect, useRef } from "react";
import type { RefObject } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import * as THREE from "three";

export interface SceneView {
    position: [number, number, number];
    target: [number, number, number];
}

interface Scene3DBackgroundProps {
    views: SceneView[];
    modelUrl?: string;
    containerRef?: RefObject<HTMLElement | null>;
    sectionIds?: string[];
}

function PlaceholderScene() {
    return (
        <>
            <mesh position={[0, 0, 0]}>
                <torusKnotGeometry args={[1.2, 0.4, 128, 32]} />
                <meshStandardMaterial color="orange" />
            </mesh>

            <mesh position={[-4, -1.5, 1]}>
                <boxGeometry args={[1.5, 1.5, 1.5]} />
                <meshStandardMaterial color="blue" />
            </mesh>

            <mesh position={[4, 1, -1]}>
                <sphereGeometry args={[1, 32, 32]} />
                <meshStandardMaterial color="red" />
            </mesh>
        </>
    );
}

function ModelScene({ url }: { url: string }) {
    const { scene } = useGLTF(url);

    return <primitive object={scene} />;
}

interface CameraRigProps {
    progressRef: { current: number };
    stopsRef: { current: number[] };
    views: SceneView[];
}

function CameraRig({
    progressRef,
    stopsRef,
    views,
}: CameraRigProps) {
    const { camera } = useThree();

    const first = views[0] ?? {
        position: [0, 0, 8] as [number, number, number],
        target: [0, 0, 0] as [number, number, number],
    };

    const currentPos = useRef(
        new THREE.Vector3(...first.position)
    );

    const currentTarget = useRef(
        new THREE.Vector3(...first.target)
    );

    useFrame((_, delta) => {
        const p = THREE.MathUtils.clamp(
            progressRef.current,
            0,
            1
        );

        const stops = stopsRef.current;

        let from = 0;
        let to = 0;

        if (stops.length > 1) {
            for (let i = 0; i < stops.length - 1; i++) {
                if (
                    p >= stops[i] &&
                    p <= stops[i + 1]
                ) {
                    from = i;
                    to = i + 1;
                    break;
                }
            }
        }

        const span =
            stops[to] - stops[from] || 1;

        let t = THREE.MathUtils.clamp(
            (p - stops[from]) / span,
            0,
            1
        );

        t = t * t * (3 - 2 * t);

        const viewA = views[from] ?? first;
        const viewB = views[to] ?? first;

        const targetPos =
            new THREE.Vector3().lerpVectors(
                new THREE.Vector3(...viewA.position),
                new THREE.Vector3(...viewB.position),
                t
            );

        const targetLook =
            new THREE.Vector3().lerpVectors(
                new THREE.Vector3(...viewA.target),
                new THREE.Vector3(...viewB.target),
                t
            );

        const k = 1 - Math.exp(-6 * delta);

        currentPos.current.lerp(targetPos, k);
        currentTarget.current.lerp(targetLook, k);

        camera.position.copy(currentPos.current);
        camera.lookAt(currentTarget.current);
    });

    return null;
}

export default function Scene3DBackground({
    views,
    modelUrl,
    containerRef,
    sectionIds,
}: Scene3DBackgroundProps) {
    const progressRef = useRef(0);
    const stopsRef = useRef<number[]>([]);

    useEffect(() => {
        const measureStops = () => {
            const root = containerRef?.current;

            const selector = sectionIds
                ?.map((id) => `#${id}`)
                .join(", ");

            const elements = selector
                ? Array.from(
                      document.querySelectorAll(selector)
                  )
                : Array.from(
                      (root ?? document).querySelectorAll(
                          "main > *"
                      )
                  );

            const scrollable =
                document.documentElement.scrollHeight -
                window.innerHeight;

            stopsRef.current = elements.map((el) => {
                const rect =
                    el.getBoundingClientRect();

                const center =
                    rect.top +
                    window.scrollY +
                    rect.height / 2;

                return THREE.MathUtils.clamp(
                    center / (scrollable || 1),
                    0,
                    1
                );
            });
        };

        const update = () => {
            const scrollable =
                document.documentElement.scrollHeight -
                window.innerHeight;

            progressRef.current =
                THREE.MathUtils.clamp(
                    (window.scrollY +
                        window.innerHeight / 2) /
                        (scrollable || 1),
                    0,
                    1
                );
        };

        let raf = 0;

        const onScroll = () => {
            if (raf) return;

            raf = requestAnimationFrame(() => {
                raf = 0;
                update();
            });
        };

        measureStops();
        update();

        window.addEventListener(
            "scroll",
            onScroll,
            { passive: true }
        );

        window.addEventListener(
            "resize",
            measureStops
        );

        const timer =
            window.setTimeout(
                measureStops,
                500
            );

        return () => {
            window.removeEventListener(
                "scroll",
                onScroll
            );

            window.removeEventListener(
                "resize",
                measureStops
            );

            window.clearTimeout(timer);

            if (raf) {
                cancelAnimationFrame(raf);
            }
        };
    }, [containerRef, sectionIds]);

    const initial =
        views[0]?.position ?? [0, 0, 8];

    return (
        <Canvas
            camera={{
                position: initial,
                fov: 50,
            }}
            dpr={[1, 2]}
            gl={{
                alpha: true,
                antialias: true,
            }}
            style={{
                position: "absolute",
                inset: 0,
                pointerEvents: "none",
            }}
        >
            <directionalLight
                position={[5, 10, 5]}
                intensity={1.5}
                color={"white"}
            />

            <CameraRig
                progressRef={progressRef}
                stopsRef={stopsRef}
                views={views}
            />

            {modelUrl ? (
                <ModelScene url={modelUrl} />
            ) : (
                <PlaceholderScene />
            )}
        </Canvas>
    );
}