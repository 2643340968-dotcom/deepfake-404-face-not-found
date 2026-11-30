(() => {
  'use strict';
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const median=values=>{const a=[...values].sort((a,b)=>a-b);return (a[Math.floor((a.length-1)/2)]+a[Math.ceil((a.length-1)/2)])/2;};
  const riskFor=cm=>Number.isFinite(cm)?clamp((50-cm)/48,0,1):null;
  // Pinhole camera-to-eye depth. Defaults assume 60° horizontal FOV and an
  // 11.7 mm iris diameter, not measured device intrinsics. Session calibration
  // replaces both assumptions with the user's measured reference distance.
  function irisSize(face,width,height) {
    if(!Array.isArray(face) || face.length<478 || width<=0 || height<=0)return null;
    const ids=[1,13,33,133,159,145,362,263,386,374,468,469,470,471,472,473,474,475,476,477];
    if(ids.some(i=>!Number.isFinite(face[i]?.x)||!Number.isFinite(face[i]?.y)||face[i].x<.015||face[i].x>.985||face[i].y<.015||face[i].y>.985))return null;
    const p=i=>({x:face[i].x,y:face[i].y*height/width});
    const d=(a,b)=>Math.hypot(p(a).x-p(b).x,p(a).y-p(b).y);
    const a=Math.max(d(469,471),d(470,472)),b=Math.max(d(474,476),d(475,477));
    const eyes=d(468,473),ew1=d(33,133),ew2=d(362,263);
    if(Math.min(a,b)*width<3 || Math.max(a,b)> .16 || eyes<.035 || a/b<.65 || a/b>1.55)return null;
    if(Math.min(ew1,ew2)<.008 || a/ew1<.18 || a/ew1>.85 || b/ew2<.18 || b/ew2>.85)return null;
    if(d(159,145)/ew1<.12 || d(386,374)/ew2<.12 || ew1/ew2<.6 || ew1/ew2>1.67)return null;
    const l=p(468),r=p(473),n=p(1),dx=r.x-l.x,dy=r.y-l.y;
    const noseProjection=((n.x-l.x)*dx+(n.y-l.y)*dy)/(eyes*eyes);
    const eyeMid={x:(l.x+r.x)/2,y:(l.y+r.y)/2},mouth=p(13),down={x:-dy/eyes,y:dx/eyes};
    const faceHeight=Math.abs((mouth.x-eyeMid.x)*down.x+(mouth.y-eyeMid.y)*down.y);
    const noseHeight=Math.abs((n.x-eyeMid.x)*down.x+(n.y-eyeMid.y)*down.y);
    if(noseProjection<.22 || noseProjection>.78 || faceHeight<eyes*.35 || noseHeight/faceHeight<.15 || noseHeight/faceHeight>.88)return null;
    return (a+b)/2;
  }
  class CameraDistance {
    constructor(){this.reset();}
    reset(){this.samples=[];this.coefficient=1.17/(2*Math.tan(Math.PI/6));this.calibrated=false;this.filtered=null;this.at=-Infinity;this.reason='distanceWaiting';this.signature=null;}
    observe(face,width,height,time,signature='') {
      const optics=`${width}x${height}:${signature}`;
      if(this.signature!==null && this.signature!==optics)this.reset();
      this.signature=optics;
      const size=irisSize(face,width,height);
      if(size===null){this.reason=face?'distanceQuality':'distanceNoFace';this.at=-Infinity;this.samples=[];this.filtered=null;return;}
      this.samples=this.samples.filter(s=>time-s.time<=2000);this.samples.push({size,time});this.samples=this.samples.slice(-7);
      const sizes=this.samples.map(s=>s.size),central=median(sizes);
      const stable=this.samples.length>=3 && time-this.samples[0].time>=220 && median(sizes.map(v=>Math.abs(v-central)))/central<.10;
      if(!stable){this.reason='distanceStabilizing';this.at=-Infinity;return;}
      const cm=this.coefficient/central;
      if(cm<8 || cm>200){this.reason='distanceRange';this.at=-Infinity;return;}
      const mix=this.filtered===null?1:1-Math.exp(-Math.max(0,time-this.at)/240);
      this.filtered=this.filtered===null?cm:this.filtered+(cm-this.filtered)*mix;
      this.at=time;this.reason=this.calibrated?'distanceCalibrated':'distanceUncalibrated';
    }
    snapshot(time) {
      const valid=time-this.at<=900 && this.filtered!==null;
      const expired=['distanceCalibrated','distanceUncalibrated'].includes(this.reason);
      return {cm:valid?this.filtered:null,risk:valid?riskFor(this.filtered):null,calibrated:this.calibrated,canCalibrate:valid,reason:valid?this.reason:expired?'distanceWaiting':this.reason};
    }
    calibrate(cm,time) {
      if(!Number.isFinite(cm)||cm<20||cm>150)return 'distanceCalibrationRange';
      if(!this.snapshot(time).canCalibrate)return 'distanceCalibrationWait';
      this.coefficient=cm*median(this.samples.map(s=>s.size));this.calibrated=true;this.filtered=cm;this.at=time;this.reason='distanceCalibrated';return 'distanceCalibrationDone';
    }
  }
  window.MaskCameraDistance=Object.freeze({CameraDistance,irisSize,riskFor});
})();
