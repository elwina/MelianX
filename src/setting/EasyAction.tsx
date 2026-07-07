import { Space, Button, Upload, message, Tooltip, ColorPicker, Modal } from "antd";
import { saveConfig } from "../lib/platform";
import { useEffect, useRef, useState } from "react";
import { FaRegLightbulb } from "react-icons/fa";
import {
	DownloadOutlined,
	UploadOutlined,
	ExpandOutlined,
	FileTextOutlined,
	SkinOutlined,
	MessageOutlined,
	InfoCircleOutlined,
	GithubOutlined,
	CopyOutlined,
} from "@ant-design/icons";
import type { InstrumentConfig, StyleConfig } from "../typing/config.type";
import type { Updater } from "use-immer";
import { autoResize } from "../utils/autoResize";
import { sleep } from "../utils/common";
import { APP_VERSION } from "../version";

interface AllConfig {
	style: StyleConfig;
	ins: InstrumentConfig;
}
interface propsType {
	styleConfig: StyleConfig;
	setStyleConfig: Updater<StyleConfig>;
	instrumentConfig: InstrumentConfig;
	onLoadStyle: (config: AllConfig) => void;
}

export default function EasyAction({
	styleConfig,
	setStyleConfig,
	instrumentConfig,
	onLoadStyle,
}: propsType) {
	const [messageApi, contextHolder] = message.useMessage();
	// const [messageApi, contextHolder2] = message.useMessage();

	const dPathRef = useRef("");
	const download = async () => {
		const allConfig: AllConfig = {
			style: styleConfig,
			ins: instrumentConfig,
		};
		const fileName = await saveConfig(allConfig, dPathRef.current);
		if (fileName) {
			message.success(`样式已下载到浏览器下载文件夹，文件名：${fileName}`);
		}
	};

	const darkChange = () => {
		setStyleConfig((draft) => {
			draft.global.dark = !draft.global.dark;
		});
	};

	const [aboutOpen, setAboutOpen] = useState(false);

	const [resizeNum, setResizeNum] = useState(0);
	const [onResize, setOnResize] = useState(false);
	// const cilckResize = () => {
	//   setIfFirstResize(!ifFirstResize);
	//   document.getElementById('autoResize')?.click();
	// };
	useEffect(() => {
		if (resizeNum % 3 !== 0) {
			document.getElementById("autoResize")?.click();
		} else {
			setOnResize(false);
		}
	}, [resizeNum]);

	useEffect(() => {
		if (onResize) {
			messageApi.loading("自动调整中", 0);
		} else {
			messageApi.destroy();
		}
	}, [onResize]);

	return (
		<>
			{contextHolder}
			{/* {contextHolder2} */}
			<Space.Compact id="easyaction">
				<Tooltip
					title="关于"
					overlayStyle={{
						display: styleConfig.global.showTooltip ? "" : "none",
					}}
				>
					<Button
						icon={<InfoCircleOutlined />}
						onClick={() => setAboutOpen(true)}
					/>
				</Tooltip>
				<Tooltip
					title={styleConfig.global.english ? "Light" : "开/关灯"}
					overlayStyle={{
						display: styleConfig.global.showTooltip ? "" : "none",
					}}
				>
					<Button
						icon={<FaRegLightbulb />}
						type={styleConfig.global.dark ? "primary" : "default"}
						onClick={darkChange}
						id="turnoff"
					/>
				</Tooltip>
				<ColorPicker
					value={styleConfig.global.primaryColor}
					presets={[
						{
							label: "Recommended",
							colors: [
								"#8b0fa4",
								"#1677ff",
								"#722ed1",
								"#7cb305",
								"#cf1322",
								"#fa541c",
								"#eb2f96",
							],
						},
					]}
					disabledAlpha
					placement="topRight"
					onChange={(color) => {
						setStyleConfig((draft) => {
							draft.global.primaryColor = color.toHexString();
						});
					}}
				>
					<Tooltip
						title={styleConfig.global.english ? "Color" : "换肤"}
						overlayStyle={{
							display: styleConfig.global.showTooltip ? "" : "none",
						}}
					>
						<Button icon={<SkinOutlined />} />
					</Tooltip>
				</ColorPicker>
				<Tooltip
					title={styleConfig.global.english ? "Auto Resize" : "自动定位"}
					overlayStyle={{
						display: styleConfig.global.showTooltip ? "" : "none",
					}}
				>
					<Button
						icon={<ExpandOutlined />}
						onClick={async () => {
							setOnResize(true);
							autoResize(styleConfig, instrumentConfig, setStyleConfig);
							await sleep(1500);
							setResizeNum(resizeNum + 1);
							// cilckResize();
						}}
						type={onResize ? "primary" : "default"}
						id="autoResize"
					/>
				</Tooltip>
				{!styleConfig.global.english && (
					<Tooltip
						title="查看讲义"
						overlayStyle={{
							display: styleConfig.global.showTooltip ? "" : "none",
						}}
					>
						<Button
							icon={<FileTextOutlined />}
							onClick={() => {
								setStyleConfig((draft) => {
									draft.global.front = true;
								});
							}}
						/>
					</Tooltip>
				)}
				<Tooltip
					title={styleConfig.global.english ? "Show Tips" : "显示提示"}
					overlayStyle={{
						display: styleConfig.global.showTooltip ? "" : "none",
					}}
				>
					<Button
						icon={<MessageOutlined />}
						type={styleConfig.global.showTooltip ? "primary" : "default"}
						onClick={() => {
							setStyleConfig((draft) => {
								draft.global.showTooltip = !draft.global.showTooltip;
							});
						}}
					/>
				</Tooltip>

				<div id="iostyle">
					<Tooltip
						title={styleConfig.global.english ? "Save" : "保存样式"}
						overlayStyle={{
							display: styleConfig.global.showTooltip ? "" : "none",
						}}
					>
						<Button icon={<DownloadOutlined />} onClick={download} />
					</Tooltip>
					<Tooltip
						title={styleConfig.global.english ? "Load" : "加载样式"}
						overlayStyle={{
							display: styleConfig.global.showTooltip ? "" : "none",
						}}
					>
						<Upload
							beforeUpload={(file) => {
								if (file.type !== "application/json") {
									message.error("请上传json文件");
								}
								const reader = new FileReader();
								reader.readAsText(file);
								reader.onload = (e) => {
									if (e.target) {
										try {
											const newStyleConfig = JSON.parse(
												e.target.result as string,
											);
											onLoadStyle(newStyleConfig);
											message.success("加载成功");
										} catch {
											message.error("文件格式错误");
										}
									} else {
										message.error("加载失败");
									}
								};
								return false;
							}}
							accept=".me.json"
							showUploadList={false}
						>
							<Button icon={<UploadOutlined />} />
						</Upload>
					</Tooltip>
				</div>
			</Space.Compact>
			<Modal
				title={<span>关于 <span style={{ fontSize: "0.8rem", fontWeight: 400, color: "#888" }}>v{APP_VERSION}</span></span>}
				open={aboutOpen}
				onCancel={() => setAboutOpen(false)}
				footer={null}
				width={440}
			>
				<div style={{ textAlign: "center", padding: "1rem 0", lineHeight: 2 }}>
					<img src="/icon.png" alt="MelianX" style={{ width: 64, height: 64, marginBottom: "0.5rem" }} />
					<div style={{ fontSize: "1.4rem", fontWeight: 700, marginBottom: "0.5rem" }}>
						<span style={{ display: "inline-block", background: "linear-gradient(90deg, rgb(139, 15, 164) 0%, rgb(34, 197, 94) 25%, rgb(234, 179, 8) 50%, rgb(249, 115, 22) 75%, rgb(177, 10, 41) 100%)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>MelianX</span>
					</div>
					<div>波动光学演示系统 · AI 全新重构</div>
					<div>
						<a href="https://github.com/elwina/MelianX" target="_blank" rel="noopener noreferrer" style={{ color: "#1677ff" }}>
							<GithubOutlined style={{ marginRight: 4 }} />项目主页
						</a>
					</div>
					<div style={{ marginTop: "1rem", textAlign: "left", fontSize: "0.9rem" }}>
						<div>
							作者: 王宇轩 (Elwina Vardal)
							<a href="https://github.com/elwina" target="_blank" rel="noopener noreferrer" style={{ marginLeft: 4, color: "inherit" }}>
								<GithubOutlined />
							</a>
						</div>
						<div>联系邮箱: elwina@yeah.net
							<CopyOutlined
								style={{ marginLeft: 6, cursor: "pointer", color: "#1677ff" }}
								onClick={() => {
									navigator.clipboard.writeText('elwina@yeah.net');
									message.success("邮箱已复制");
								}}
							/>
						</div>
						<div>图形设计: 开欣</div>
						<div>宣发: 吴家盛</div>
						<div>鸣谢: 马楷晴 赵雨奇</div>
						<div style={{ marginTop: "0.5rem", color: "#666" }}>第九届全国大学生物理实验竞赛获奖作品</div>
						<div style={{ marginTop: "0.5rem", color: "#aaa" }}>Copyright © 2023–2026</div>
						<div style={{ marginTop: "0.8rem", padding: "0.5rem", background: "#f5f5f5", borderRadius: 4, fontSize: "0.8rem", lineHeight: 1.6, textAlign: "left", position: "relative" }}>
							<div style={{ color: "#999", marginBottom: 2 }}>引用格式:</div>
							<div>[1]王宇轩.基于Web技术的可视化教具开发——以“波动光学演示系统”为例[J].中学物理教学参考,2025,54(23):58-61.</div>
							<CopyOutlined
								style={{ position: "absolute", top: 6, right: 8, cursor: "pointer", color: "#1677ff" }}
								onClick={() => {
									navigator.clipboard.writeText('[1]王宇轩.基于Web技术的可视化教具开发——以“波动光学演示系统”为例[J].中学物理教学参考,2025,54(23):58-61.');
									message.success("引用已复制");
								}}
							/>
						</div>
					</div>
				</div>
			</Modal>
		</>
	);
}
