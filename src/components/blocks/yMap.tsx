import { YMaps, Map, Placemark } from "@pbe/react-yandex-maps";
import { useEffect, useState } from "react";

export type MapPoint = {
    coords: [number, number];
    caption: string;
};

type YandexMapProps = {
    points: MapPoint[];
    zoom?: number;
};

export default function YandexMap({ points, zoom }: YandexMapProps) {
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const updateLayout = () => {
            setIsMobile(window.innerWidth <= 768);
        };

        updateLayout();
        window.addEventListener("resize", updateLayout);

        return () => window.removeEventListener("resize", updateLayout);
    }, []);

    const center: [number, number] = [
        points.reduce((sum, p) => sum + p.coords[0], 0) / points.length,
        points.reduce((sum, p) => sum + p.coords[1], 0) / points.length,
    ];

    const mapHeight = isMobile ? "300px" : "500px";

    const mapZoom = zoom ?? (
        points.length === 1
            ? 16
            : isMobile ? 11 : 12
    );

    return (
        <YMaps query={{ apikey: "c0f175cb-8f6e-44bb-8b4c-19de08734a70" }}>
            <Map
                key={points.map((p) => p.caption).join('|')}
                defaultState={{ center, zoom: mapZoom }}
                width="100%"
                height={mapHeight}
            >
                {points.map((point) => (
                    <Placemark
                        key={point.caption}
                        geometry={point.coords}
                        properties={{ iconCaption: point.caption }}
                    />
                ))}
            </Map>
        </YMaps>
    );
}