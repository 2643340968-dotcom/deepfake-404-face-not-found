(() => {
  'use strict';
  window.MaskPublicPreview=true;
  window.MaskProcessingHandoff=false;
  Object.assign(window.MaskDesign.messages.zh, {
    archivePrivacy:'仅在当前浏览器保存触发、口罩配置及估距元数据。\n不保存人脸、图片、视频或关键点。',
    footerStatus:'BROWSER LIVE — 2026',liveMinimalNote:'浏览器实时体验 · 画面仅在本机处理',
    guideHold:'保持约 0.6 秒',guideStepHold:'保持约 0.6 秒激活；双手都离开画面后，口罩消失。',
    guidePrivacy:'无需 Processing 或 Arduino。点击开始后才请求摄像头；画面仅在设备内处理，不上传、不保存。Live 中自动估距，可用尺测距离校准。仅在本浏览器保存交互元数据。',guideStart:'开启摄像头，开始体验',
    browserPreparing:'正在加载识别模型，首次开启可能需要片刻…',browserAllowCamera:'请允许摄像头访问；识别模型也在加载中…',browserCannotStart:'暂时无法开始',
    browserPermissionIssue:'尚未获得摄像头权限。请在浏览器的网站设置中允许访问，再点重新开始。',browserNoCameraIssue:'没有找到摄像头。请连接摄像头，或换用带摄像头的手机或电脑。',browserCameraBusyIssue:'摄像头被其他应用占用。关闭其他视频应用后再试。',browserCameraIssue:'摄像头画面已中断。请检查设备后重新开始。',browserModelIssue:'识别模型加载失败。请检查网络后重试；模型可能需要首次下载。',browserUnsupportedIssue:'请使用最新版 Chrome、Edge 或 Safari，并通过 HTTPS 打开页面。',
    browserDistancePanel:'摄像头估距',browserDistanceLabel:'距离 · 估计值',browserRiskLabel:'距离 Risk · 估算',browserNear:'2 cm → 100%',browserFar:'≥ 50 cm → 0%',
    distanceSettings:'校准与说明',distanceReference:'实测距离（cm）',distanceCalibrate:'校准',distanceReset:'清除校准',distanceUnknown:'距离未知',
    distanceCalibrationHelp:'用尺量摄像头到双眼的距离（20–150 cm），正对镜头，填入数值再校准。仅本次开启有效；换人或调整摄像头缩放后请重校。',
    distanceEstimateNote:'估计的是脸到摄像头的距离，不是他人与屏幕的距离。默认视角可能产生较大误差，建议先校准。Risk 仅驱动视觉，非真实隐私风险；50 cm 内靠近时形变增强。',
    distanceWaiting:'等待稳定画面，距离未知。',distanceNoFace:'请让一张脸完整进入画面。',distanceQuality:'请正对镜头、睁开双眼并保持光线充足。',distanceStabilizing:'正在稳定估距，请稍等…',distanceRange:'超出估距范围（约 8–200 cm），请调整位置。',distanceUncalibrated:'未校准 · 通用视角参考估计',distanceCalibrated:'已校准 · 仍为摄像头估计值',
    distanceCalibrationRange:'请输入 20–150 cm 的实测距离。',distanceCalibrationWait:'请先让双眼清晰进入画面，等待稳定估距。',distanceCalibrationDone:'校准完成。本次开启有效，数值仍为估计值。',distanceCalibrationCleared:'校准已清除，正在重新估计。',
    cameraEstimateEvent:'手势记录 · 摄像头估距',legacySimulation:'旧模拟值',legacySimulationEvent:'历史手势记录 · 手动模拟距离',distanceMethod:'距离来源',distanceMethodCalibrated:'摄像头估计 · 本次校准',distanceMethodDefault:'摄像头估计 · 未校准参考视角',
    distanceLabel:'距离（估计）',riskLabel:'距离 Risk',closestDistance:'最小距离（估计）',peakRisk:'最高距离 Risk',historyIntro:'回看你的手势触发、估距与数字口罩的回应。',eventsLabel:'手势触发',responsesLabel:'口罩回应',releasePose:'双手移出画面后结束回应',cameraIssue:'请检查摄像头权限或设备后重试。',engineIssue:'请检查网络与摄像头权限后重试。',archiveLoadError:'本浏览器的记录暂时无法读取，请重试。'
  });
  Object.assign(window.MaskDesign.messages.en, {
    archivePrivacy:'Only gesture, mask and distance-estimate metadata stays in this browser.\nNo faces, images, videos or landmarks are saved.',
    footerStatus:'BROWSER LIVE — 2026',liveMinimalNote:'BROWSER LIVE · PROCESSED ON THIS DEVICE',guideHold:'Hold for about 0.6 seconds',guideStepHold:'Hold for about 0.6 seconds to activate. Move both hands out of view to end the response.',guidePrivacy:'No Processing or Arduino needed. The camera starts only when you begin. Images stay on this device, never uploaded or saved. Live estimates distance; calibrate with a ruler. Only interaction metadata is saved in this browser.',guideStart:'Enable camera and begin',
    browserPreparing:'Loading recognition models. The first start may take a moment…',browserAllowCamera:'Allow camera access while the recognition models load…',browserCannotStart:'Unable to start yet',browserPermissionIssue:'Camera permission was not granted. Allow camera access in this site’s browser settings, then try again.',browserNoCameraIssue:'No camera was found. Connect one or try a phone or computer with a camera.',browserCameraBusyIssue:'Another app is using the camera. Close other video apps and try again.',browserCameraIssue:'The camera feed stopped. Check the device and start again.',browserModelIssue:'Recognition models could not load. Check the network and retry.',browserUnsupportedIssue:'Try a current version of Chrome, Edge or Safari over HTTPS.',
    browserDistancePanel:'CAMERA DISTANCE',browserDistanceLabel:'Distance · estimated',browserRiskLabel:'Distance Risk · est.',browserNear:'2 cm → 100%',browserFar:'≥ 50 cm → 0%',
    distanceSettings:'Calibration & details',distanceReference:'Measured distance (cm)',distanceCalibrate:'Calibrate',distanceReset:'Clear calibration',distanceUnknown:'Distance unknown',
    distanceCalibrationHelp:'Measure from the camera to your eyes (20–150 cm), face forward, enter the distance and calibrate. Valid for this session. Recalibrate for another person or after changing camera zoom.',
    distanceEstimateNote:'Estimates face-to-camera distance, not another person’s distance to the screen. Default optics may cause large errors; calibrate first. Risk only drives visuals, not a privacy-risk probability. Move within 50 cm to increase deformation.',
    distanceWaiting:'Waiting for a stable view. Distance unknown.',distanceNoFace:'Keep one complete face in view.',distanceQuality:'Face forward with both eyes open in good lighting.',distanceStabilizing:'Stabilizing the distance estimate…',distanceRange:'Outside the estimated range (about 8–200 cm). Adjust your position.',distanceUncalibrated:'Uncalibrated · assumed camera optics',distanceCalibrated:'Calibrated · still a camera estimate',
    distanceCalibrationRange:'Enter a measured distance of 20–150 cm.',distanceCalibrationWait:'Keep both eyes clear and wait for a stable estimate.',distanceCalibrationDone:'Calibrated for this session. Values remain estimates.',distanceCalibrationCleared:'Calibration cleared. Estimating again.',
    cameraEstimateEvent:'GESTURE EVENT · CAMERA ESTIMATE',legacySimulation:'old simulation',legacySimulationEvent:'PAST GESTURE · MANUAL DISTANCE SIMULATION',distanceMethod:'Distance source',distanceMethodCalibrated:'Camera estimate · session calibration',distanceMethodDefault:'Camera estimate · assumed optics',
    distanceLabel:'Distance (est.)',riskLabel:'Distance Risk',closestDistance:'Closest distance (est.)',peakRisk:'Peak distance Risk',historyIntro:'Revisit your gesture activations, distance estimates and mask responses.',eventsLabel:'Gesture activations',responsesLabel:'Mask responses',releasePose:'Move both hands out of view to finish',cameraIssue:'Check camera permissions and the device, then retry.',engineIssue:'Check the network and camera permission, then retry.',archiveLoadError:'This browser’s records could not be read. Please retry.'
  });
})();
