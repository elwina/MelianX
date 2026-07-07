import { Button } from "antd";
import { useRef, useState } from "react";
import {
	BiSignal1,
	BiSignal2,
	BiSignal3,
	BiSignal4,
	BiSignal5,
} from "react-icons/bi";
import svg from "@static/settings/CircleS.svg";
import svg2 from "@static/settings/CircleS2.png";

interface propsType {
	values: number[];
	onChange: (values: number[]) => void;
	options: {
		min: number;
		max: number;
		step: number;
		round: number;
	};
}

export default function CircleSlider({ values, onChange, options }: propsType) {
	const ifDragging = useRef<boolean>(false);

	const zoom = [0.5, 1, 2, 4, 8];
	const [zoomInd, setZoomInd] = useState<number>(1);

	// Ref to access latest state inside document-level event listeners
	const stateRef = useRef({ values, zoomInd, options, onChange });
	stateRef.current = { values, zoomInd, options, onChange };

	const value = ((values[0] % options.round) / options.round) * 360;

	const zoomIcon = [
		<BiSignal1 key="1" />,
		<BiSignal2 key="2" />,
		<BiSignal3 key="3" />,
		<BiSignal4 key="4" />,
		<BiSignal5 key="5" />,
	];

	const startDrag = (clientX: number) => {
		ifDragging.current = true;
		document.body.style.cursor = "e-resize";
		document.body.style.userSelect = "none";
		let lastX = clientX;

		const handleMove = (cx: number) => {
			if (!ifDragging.current) return;
			const deltaX = cx - lastX;
			lastX = cx;
			const { values: v, zoomInd: zi, options: opt, onChange: oc } =
				stateRef.current;
			let newValue = v[0] + Math.floor(deltaX * zoom[zi]) * opt.step;
			if (newValue > opt.max) newValue = opt.max;
			else if (newValue < opt.min) newValue = opt.min;
			oc(Array.from(v).fill(newValue));
		};

		const endDrag = () => {
			ifDragging.current = false;
			document.body.style.cursor = "default";
			document.body.style.userSelect = "";
			document.removeEventListener("mousemove", mouseMoveHandler);
			document.removeEventListener("mouseup", mouseUpHandler);
			document.removeEventListener("touchmove", touchMoveHandler);
			document.removeEventListener("touchend", touchUpHandler);
		};

		const mouseMoveHandler = (ev: MouseEvent) => handleMove(ev.clientX);
		const mouseUpHandler = () => endDrag();
		const touchMoveHandler = (ev: TouchEvent) => {
			if (ev.touches.length > 0) {
				ev.preventDefault();
				handleMove(ev.touches[0].clientX);
			}
		};
		const touchUpHandler = () => endDrag();

		document.addEventListener("mousemove", mouseMoveHandler);
		document.addEventListener("mouseup", mouseUpHandler);
		document.addEventListener("touchmove", touchMoveHandler, {
			passive: false,
		});
		document.addEventListener("touchend", touchUpHandler);
	};

	const handleMouseDown = (e: React.MouseEvent) => {
		e.preventDefault();
		e.stopPropagation();
		startDrag(e.clientX);
	};

	const handleTouchStart = (e: React.TouchEvent) => {
		e.preventDefault();
		e.stopPropagation();
		if (e.touches.length === 0) return;
		startDrag(e.touches[0].clientX);
	};

	return (
		<>
			<div>
				<img
					src={svg}
					alt="CircleSlider"
					style={{ objectFit: "contain", transform: `rotate(${value}deg)` }}
					height={80}
					onContextMenu={(e) => {
						e.preventDefault();
					}}
					draggable="false"
				/>
			</div>
			<div
				style={{
					display: "inline-flex",
					flexDirection: "row",
					alignItems: "center",
					justifyContent: "center",
				}}
			>
				<div>
					<Button
						onClick={() => {
							setZoomInd((i) => (i + 1) % zoom.length);
						}}
					>
						{zoomIcon[zoomInd]}
					</Button>
				</div>
				<div>
					<div
						onMouseDown={handleMouseDown}
						onTouchStart={handleTouchStart}
						style={{ display: "inline-block", touchAction: "none" }}
					>
						<img
							src={svg2}
							alt="CircleSlider"
							height={20}
							width={80}
							onContextMenu={(e) => {
								e.preventDefault();
							}}
							draggable="false"
							onMouseEnter={() => {
								if (!ifDragging.current) {
									document.body.style.cursor = "pointer";
								}
							}}
							onMouseLeave={() => {
								if (!ifDragging.current) {
									document.body.style.cursor = "default";
								}
							}}
						/>
					</div>
				</div>
			</div>
		</>
	);
}
