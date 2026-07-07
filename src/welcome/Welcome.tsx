import { Button, Space, Upload, message } from "antd";
import { type CSSProperties, useRef, useState } from "react";
import {
	CaretUpOutlined,
	UpSquareOutlined,
	DownSquareOutlined,
	CheckOutlined,
	StopOutlined,
	SendOutlined,
	TranslationOutlined,
	InboxOutlined,
	CloseOutlined,
} from "@ant-design/icons";
import { useKeyPress } from "ahooks";

import SwitchExp from "../experiment/switchExp";
import { defaultExpMap } from "../experiment/default";
import type { InstrumentConfig, StyleConfig } from "../typing/config.type";
import type { Updater } from "use-immer";
import "./Welcome.css";
import { VscChromeClose } from "react-icons/vsc";
import backjpg from "@static/back1.jpg";
import { APP_VERSION } from "../version";

interface propsType {
	styleConfig: StyleConfig;
	instrumentConfig: InstrumentConfig;
	setInstrumentConfig: Updater<InstrumentConfig>;
	setStyleConfig: Updater<StyleConfig>;
	onChange: (name: string, config: InstrumentConfig) => void;
}

export function Welcome({
	styleConfig,
	instrumentConfig,
	setInstrumentConfig,
	setStyleConfig,
	onChange,
}: propsType) {
	const [expMap, setExpMap] = useState(new Map<string, InstrumentConfig>());

	const ustyle: CSSProperties = {
		// color: '#ffffff',
		fontFamily: "STSong,SimSun",
		marginTop: "1.5rem",
		fontSize: "1.8rem",
		letterSpacing: "0.1em",
		flexShrink: 0,
		// backdropFilter: 'blur(5px)',
	};

	function enterExp(name: string) {
		const config = expMap.get(name)!;
		onChange(name, config);
	}

	function deleteExp(name: string) {
		if (defaultExpMap.has(name)) return;
		const key = "melianx-custom-experiments";
		const existing = JSON.parse(
			localStorage.getItem(key) || "[]",
		) as InstrumentConfig[];
		const filtered = existing.filter((c) => c.name !== name);
		localStorage.setItem(key, JSON.stringify(filtered));
		setExpMap((prev) => {
			const next = new Map(prev);
			next.delete(name);
			return next;
		});
		window.dispatchEvent(
			new CustomEvent("melianx-experiments-changed"),
		);
		message.success(`实验「${name}」已删除`);
	}

	function enterGuide() {
		setStyleConfig((draft) => {
			draft.global.guide = true;
		});
		enterExp("杨氏双缝干涉");
	}
	const [ifKey, setIfKey] = useState(false);
	const [keynow, setKeynow] = useState(0);

	useKeyPress("uparrow", () => {
		document.getElementById("welcome-btn-up")?.click();
	});
	useKeyPress("downarrow", () => {
		document.getElementById("welcome-btn-down")?.click();
	});
	useKeyPress("enter", () => {
		document.getElementById("welcome-btn-enter")?.click();
	});

	const choices = Array.from(expMap.keys()).map((name, i) => {
		const isCustom = !defaultExpMap.has(name);
		return (
			<div key={name} style={{ position: "relative" }}>
				<button
					style={ustyle}
					className="custom-btn btn-5"
					type="button"
					onClick={() => {
						enterExp(name);
					}}
					id={`welcome-mainbtn-${i + 1}`}
				>
					<div>
						{ifKey && i + 1 === keynow && <SendOutlined />}
						{name}
					</div>
				</button>
				{isCustom && (
					<button
						style={{
							position: "absolute",
							right: "0.8rem",
							top: "50%",
							transform: "translateY(-50%)",
							background: "rgba(255,255,255,0.15)",
							border: "none",
							borderRadius: "50%",
							width: "1.4rem",
							height: "1.4rem",
							color: "#fff",
							cursor: "pointer",
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							fontSize: "0.7rem",
							padding: 0,
						}}
						onClick={(e) => {
							e.stopPropagation();
							deleteExp(name);
						}}
					>
						<CloseOutlined />
					</button>
				)}
			</div>
		);
	});

	return (
		<>
			<div
				style={{
					backgroundColor: "#000000",
					backgroundImage: `url(${backjpg})`,

					position: "absolute",
					top: 0,
					left: 0,
					width: "100vw",
					height: "100vh",
					margin: 0,
					padding: 5,
					userSelect: "none",

					zIndex: 100000,

					display: "grid",
					gridTemplateColumns: "9fr 16fr",
				}}
			>
				<div />
				<div
					style={{
						display: "flex",
						flexDirection: "column",
						justifyContent: "top",
						alignItems: "center",
						overflow: "auto",
					}}
				>
					<div
						style={{
							fontSize: "2.5rem",
							color: "#ffffff",
							fontFamily: "STFangsong,FangSong",

							marginTop: "3rem",
							marginBottom: "2.5rem",
						}}
						className="title"
					>
						{styleConfig.global.english
							? "Welcome to Optics Experiment System"
							: "欢迎来到波动光学演示系统"}
					</div>

					<button
						style={ustyle}
						type="button"
						onClick={() => {
							enterGuide();
						}}
						className="custom-btn btn-5"
						id="welcome-mainbtn-0"
					>
						<div>
							{ifKey && keynow === 0 && <SendOutlined />}
							教程（杨氏双缝）
						</div>
					</button>

					{choices}
			
					<Upload
							accept=".json"
							showUploadList={false}
							beforeUpload={(file) => {
								const reader = new FileReader();
								reader.onload = (e) => {
									try {
										const config = JSON.parse(
											e.target?.result as string,
										) as InstrumentConfig;
										if (!config.name || !config.lens || !config.screen) {
											message.error("配置文件格式不正确");
											return;
										}
										// Store in localStorage for persistence
										const key = "melianx-custom-experiments";
										const existing = JSON.parse(
											localStorage.getItem(key) || "[]",
										) as InstrumentConfig[];
										const filtered = existing.filter(
											(c) => c.name !== config.name,
										);
										filtered.push(config);
										localStorage.setItem(key, JSON.stringify(filtered));
										
										// Update local expMap
										setExpMap((prev) => {
											const next = new Map(prev);
											next.set(config.name, config);
											return next;
										});
										
										window.dispatchEvent(
											new CustomEvent("melianx-experiments-changed"),
										);
										
										message.success(`实验「${config.name}」已加载`);
									} catch (err) {
										message.error("JSON 解析失败");
									}
								};
								reader.readAsText(file);
								return false; // prevent actual upload
							}}
						>
							<button
								style={ustyle}
								className="custom-btn btn-5"
								type="button"
							>
								<div>
									<InboxOutlined />
									{styleConfig.global.english
										? " Upload Experiment Config"
										: " 上传实验配置"}
								</div>
							</button>
					</Upload>
				</div>
			</div>

			<div
				style={{
					position: "fixed",
					bottom: 0,
					right: 0,
					zIndex: 100001,
				}}
			>
				<span style={{ color: "white" }}>v{APP_VERSION}&emsp;</span>
				<Space.Compact>
					<Button
						icon={<TranslationOutlined />}
						onClick={() => {
							setStyleConfig((draft) => {
								draft.global.english = !draft.global.english;
							});
						}}
					/>

					<Button
						icon={<UpSquareOutlined />}
						onClick={() => {
							if (ifKey && keynow !== 0) {
								setKeynow(keynow - 1);
							} else if (!ifKey) {
								setIfKey(true);
								setKeynow(0);
							}
						}}
						id="welcome-btn-up"
					/>
					<Button
						icon={<DownSquareOutlined />}
						onClick={() => {
							if (ifKey && keynow !== choices.length) {
								setKeynow(keynow + 1);
							} else if (!ifKey) {
								setIfKey(true);
								setKeynow(choices.length);
							}
						}}
						id="welcome-btn-down"
					/>
					<Button
						icon={<CheckOutlined />}
						onClick={() => {
							if (ifKey) {
								setIfKey(false);
								document.getElementById(`welcome-mainbtn-${keynow}`)?.click();
							}
						}}
						id="welcome-btn-enter"
					/>
					<Button
						icon={ifKey ? <StopOutlined /> : <VscChromeClose />}
						onClick={() => {
							if (ifKey) {
								setIfKey(false);
							} else window.close();
						}}
					/>
				</Space.Compact>
			</div>

			<SwitchExp
				exp=""
				styleConfig={styleConfig}
				setStyleConfig={setStyleConfig}
				onChange={() => {}}
				show={false}
				onChangeExp={(expMap) => {
					setExpMap(expMap);
				}}
			/>
		</>
	);
}
