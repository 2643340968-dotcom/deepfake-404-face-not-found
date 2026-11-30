# 404 FACE NOT FOUND · Browser Live

Public experience: https://2643340968-dotcom.github.io/deepfake-404-face-not-found/

The final browser experience runs on the visitor's device: camera capture, face and two-hand tracking, a held two-L frame gesture, eight configurable masks, changing characters, face blur, hand skeletons, camera distance estimates, distance-driven deformation and a searchable local event archive. It needs a camera, HTTPS and a current browser with WebAssembly, workers and camera access. No Processing, Arduino, local server, ChatGPT account or API key is required.

Choose a mask, customize it, read the guide, and enable the camera. Hold both inward L-shaped hands for about 0.6 seconds to activate the mask. It stays on through gesture release or a single visible hand, then disappears after both hands leave for about 700 ms. Cached face placement expires after 4.5 seconds of occlusion; multiple faces, stalled inference and exit reset activation. Exit or backgrounding stops the camera and recognition worker.

Distance is explicitly an **estimate from the camera to the user's eyes**, not the distance to a photographer or bystander. Iris size provides a pinhole-camera estimate using assumed horizontal FOV 60° and iris diameter 11.7 mm. Default optics may have large device-dependent errors. For better consistency, use a ruler to measure camera-to-eye distance (20–150 cm), face forward, and calibrate in Live. Calibration applies only to the current camera session and person; camera resolution/zoom changes invalidate it. Eyes must be clear, open and facing the camera. Invalid, missing, multiple-face, out-of-range or stale observations show unknown rather than fabricated values. The prototype accepts estimates around 8–200 cm; this is an operating guard, not an accuracy claim.

Distance Risk is the previous prototype response mapping: 2 cm → 100%, 50 cm and farther → 0%. It smoothly drives mask width, blur and movement. At distances over 50 cm, Risk intentionally stays at zero. It is **not a calibrated privacy-risk or Deepfake-success probability**. No distance accuracy or privacy-effectiveness study has been performed for this website.

Camera frames and landmarks remain in memory, never uploaded or saved. Only gesture times, mask settings, estimated minimum distance, peak distance Risk and calibration/source flags are stored locally in this browser (up to 500 events). Old manual-distance records remain visibly marked as simulations. Fictional sample records are separate. Export includes metadata only. Third-party fonts may be requested; models and recognition libraries are served from this site.

MediaPipe Tasks Vision 1.1.1 and face/hand models are self-hosted, with Apache license in `vendor/LICENSE.txt`. Method background: [Google Research: MediaPipe Iris](https://research.google/blog/mediapipe-iris-real-time-iris-tracking-depth-estimation/) and [Face Landmarker](https://ai.google.dev/edge/mediapipe/solutions/vision/face_landmarker). Research accuracy figures for Google's own pipeline do not validate this implementation with assumed camera optics.

The separate historical Processing + Arduino edition remains at [/processing/](https://2643340968-dotcom.github.io/deepfake-404-face-not-found/processing/). The root URL above is the final browser edition.
