import { useMap } from "ahooks";
import { Button, Select, Space, Upload, Dropdown, message, Tooltip } from "antd";
import { useEffect, useRef, useState } from "react";
import {
	UploadOutlined,
	DeleteOutlined,
	UpOutlined,
	DownOutlined,
	HomeOutlined,
} from "@ant-design/icons";
import type { InstrumentConfig, StyleConfig } from "../typing/config.type";
import type { Updater } from "use-immer";
import { defaultExpMap } from "./default";

type propType = {
	exp: string;
	styleConfig: StyleConfig;
	setStyleConfig: Updater<StyleConfig>;
	onChange: (name: string, config: InstrumentConfig) => void;
	show?: boolean;
	onChangeExp?: (expMap: Map<string, InstrumentConfig>) => void;
};

export default function SwitchExp({
	exp,
	styleConfig,
	setStyleConfig,
	onChange,
	show = true,
	onChangeExp = () => {},
}: propType) {
	const [expMap, { set: setExpMap, remove: removeExp }] =
		useMap(defaultExpMap);
	const expMapRef = useRef(expMap);
	expMapRef.current = expMap;

	useEffect(() => {
		onChangeExp(expMap);
	}, [expMap]);

	function loadExperiments() {
		try {
			const stored = JSON.parse(
				localStorage.getItem("melianx-custom-experiments") || "[]",
			) as InstrumentConfig[];
			const storedNames = new Set(stored.map((c) => c.name));
			// Remove custom experiments no longer in localStorage
			expMapRef.current.forEach((_, name) => {
				if (!defaultExpMap.has(name) && !storedNames.has(name)) {
					removeExp(name);
				}
			});
			// Add/update from localStorage
			stored.forEach((conf) => {
				setExpMap(conf.name, conf);
			});
		} catch (e) {
			console.error("Failed to load custom experiments:", e);
		}
	}

	function uploadExp(file: File) {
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
				const key = "melianx-custom-experiments";
				const existing = JSON.parse(
					localStorage.getItem(key) || "[]",
				) as InstrumentConfig[];
				const filtered = existing.filter(
					(c) => c.name !== config.name,
				);
				filtered.push(config);
				localStorage.setItem(key, JSON.stringify(filtered));
				setExpMap(config.name, config);
				window.dispatchEvent(
					new CustomEvent("melianx-experiments-changed"),
				);
				message.success(`实验「${config.name}」已加载`);
			} catch (err) {
				message.error("JSON 解析失败");
			}
		};
		reader.readAsText(file);
	}

	function deleteExp(name: string) {
		if (defaultExpMap.has(name)) return;
		const key = "melianx-custom-experiments";
		const existing = JSON.parse(
			localStorage.getItem(key) || "[]",
		) as InstrumentConfig[];
		const filtered = existing.filter((c) => c.name !== name);
		localStorage.setItem(key, JSON.stringify(filtered));
		removeExp(name);
		window.dispatchEvent(
			new CustomEvent("melianx-experiments-changed"),
		);
		message.success(`实验「${name}」已删除`);
	}

	const customExpNames = Array.from(expMap.keys()).filter(
		(name) => !defaultExpMap.has(name),
	);

	useEffect(() => {
		loadExperiments();
		const handler = () => loadExperiments();
		window.addEventListener("melianx-experiments-changed", handler);
		return () => {
			window.removeEventListener("melianx-experiments-changed", handler);
		};
	}, []);

	const [expOpt, setExpOpt] = useState([
		{ label: "loading", value: "loading" },
	]);

	const ifOpen = styleConfig.global.expOpen;
	const setIfOpen = (val: boolean) => {
		setStyleConfig((draft) => {
			draft.global.expOpen = val;
		});
	};

	useEffect(() => {
		const arr = Array.from(expMap);
		setIfOpen(false);
		setExpOpt(
			arr.map(([label, value]) => {
				return { label: label, value: label };
			}),
		);
		setIfOpen(true);
	}, [expMap]);

	function changeConfig(name: string) {
		onChange(name, expMap.get(name) as InstrumentConfig);
	}

	useEffect(() => {
		setIfOpen(false);
		setTimeout(() => {
			setIfOpen(true);
		});
	}, [styleConfig.setting.expHeight]);

	if (show)
		return (
			<div
				style={{
					position: "fixed",
					bottom: styleConfig.setting.expHeight,
					right: 0,
					zIndex: 200,
				}}
				id="switchExp"
			>
				<Select
					placement="topLeft"
					value={exp}
					options={expOpt}
					open={ifOpen}
					onChange={(value) => {
						changeConfig(value);
					}}
					style={{ width: 200 }}
					suffixIcon={null}
					popupClassName="exp-select"
					dropdownStyle={{ zIndex: 5000 }}
				/>
				<br />
				<Space.Compact>
					<Button
						icon={ifOpen ? <UpOutlined /> : <DownOutlined />}
						onClick={() => {
							setIfOpen(!ifOpen);
						}}
						id="switchExpOpenBtn"
					/>
					<Tooltip
						title={styleConfig.global.english ? "Home" : "主页"}
						overlayStyle={{
							display: styleConfig.global.showTooltip ? "" : "none",
						}}
					>
						<Button
							icon={<HomeOutlined />}
							onClick={() => {
								setStyleConfig((draft) => {
									draft.global.welcome = true;
								});
							}}
						/>
					</Tooltip>
					<Tooltip
						title={styleConfig.global.english ? "Upload Experiment Config" : "上传实验配置"}
						overlayStyle={{
							display: styleConfig.global.showTooltip ? "" : "none",
						}}
					>
						<Upload
							accept=".json"
							showUploadList={false}
							beforeUpload={(file) => {
								uploadExp(file);
								return false;
							}}
						>
							<Button icon={<UploadOutlined />} />
						</Upload>
					</Tooltip>
					<Tooltip
						title={styleConfig.global.english ? "Delete Experiment Config" : "删除实验配置"}
						overlayStyle={{
							display: styleConfig.global.showTooltip ? "" : "none",
						}}
					>
						<Dropdown
							menu={{
								items: customExpNames.map((name) => ({
									key: name,
									label: name,
								})),
								onClick: ({ key }) => deleteExp(key),
							}}
							trigger={["click"]}
							placement="top"
							disabled={customExpNames.length === 0}
						>
							<Button
								icon={<DeleteOutlined />}
								disabled={customExpNames.length === 0}
							/>
						</Dropdown>
					</Tooltip>
				</Space.Compact>
			</div>
		);
	else return null;
}
