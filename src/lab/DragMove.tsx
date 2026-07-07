import { useRef } from "react";
import { TbHandMove } from "react-icons/tb";
import type { InstrumentConfig, StyleConfig } from "../typing/config.type";

interface propsType {
	id: number;
	instrumentConfig: InstrumentConfig;
	styleConfig: StyleConfig;
	onchange: (id: number, distancemm: number) => void;
}

export default function DragMove({
	id,
	instrumentConfig,
	styleConfig,
	onchange,
}: propsType) {
	const hStyle = styleConfig.holder;
	const draggingRef = useRef(false);

	const updateDistance = (clientX: number) => {
		let newDistance =
			(clientX - hStyle.leftMargin - hStyle.leftPadding) / hStyle.xScale;
		if (id === 0 && newDistance < 0) {
			newDistance = 0;
		}
		if (id > 0 && newDistance < instrumentConfig.lens[id - 1].distancemm) {
			newDistance = instrumentConfig.lens[id - 1].distancemm;
		}
		if (
			id < instrumentConfig.lens.length - 1 &&
			newDistance > instrumentConfig.lens[id + 1].distancemm
		) {
			newDistance = instrumentConfig.lens[id + 1].distancemm;
		}
		newDistance = Math.round(newDistance);
		onchange(id, newDistance);
	};

	const handleMouseDown = (e: React.MouseEvent) => {
		e.preventDefault();
		e.stopPropagation();
		draggingRef.current = true;
		document.body.style.cursor = "grabbing";
		document.body.style.userSelect = "none";

		const handleMouseMove = (ev: MouseEvent) => {
			if (!draggingRef.current) return;
			updateDistance(ev.clientX);
		};

		const handleMouseUp = () => {
			draggingRef.current = false;
			document.body.style.cursor = "default";
			document.body.style.userSelect = "";
			document.removeEventListener("mousemove", handleMouseMove);
			document.removeEventListener("mouseup", handleMouseUp);
		};

		document.addEventListener("mousemove", handleMouseMove);
		document.addEventListener("mouseup", handleMouseUp);
		// Update immediately on mousedown
		updateDistance(e.clientX);
	};

	const handleTouchStart = (e: React.TouchEvent) => {
		e.preventDefault();
		e.stopPropagation();
		if (e.touches.length === 0) return;
		draggingRef.current = true;
		document.body.style.userSelect = "none";

		const handleTouchMove = (ev: TouchEvent) => {
			if (!draggingRef.current || ev.touches.length === 0) return;
			ev.preventDefault();
			updateDistance(ev.touches[0].clientX);
		};

		const handleTouchEnd = () => {
			draggingRef.current = false;
			document.body.style.userSelect = "";
			document.removeEventListener("touchmove", handleTouchMove);
			document.removeEventListener("touchend", handleTouchEnd);
		};

		document.addEventListener("touchmove", handleTouchMove, {
			passive: false,
		});
		document.addEventListener("touchend", handleTouchEnd);
		updateDistance(e.touches[0].clientX);
	};

	return (
		<div
			onMouseDown={handleMouseDown}
			onTouchStart={handleTouchStart}
			style={{
				cursor: "grab",
				display: "inline-flex",
				touchAction: "none",
			}}
		>
			<TbHandMove style={{ fontSize: 25 }} />
		</div>
	);
}
