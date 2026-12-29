/* Polar — portada Everest: subida en 3D dirigida por el scroll. Requiere three.min.js (r128). */
(function(){
  function ss(a,b,x){var t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)}
  var ev=document.getElementById('everest'),stage=ev.querySelector('.ev-stage'),root=document.documentElement;
  var sections=[].slice.call(ev.querySelectorAll('.ev-sec'));
  function scrollU(){
    var r=ev.getBoundingClientRect(),max=r.height-window.innerHeight;
    return max>0?Math.min(1,Math.max(0,-r.top/max)):0;
  }
  var evVisible=true;
  function hud(u){
    var i=Math.round(u*5);sections.forEach(function(s,k){s.classList.toggle('on',k===i)});
    var r=ev.getBoundingClientRect();evVisible=r.bottom>0&&r.top<window.innerHeight;
    root.classList.toggle('ev-dark',r.bottom>90);
  }
  window.addEventListener('scroll',function(){hud(scrollU())},{passive:true});
  window.addEventListener('resize',function(){hud(scrollU())});
  hud(scrollU());

  // menú
  var mb=document.getElementById('ev-menu-btn'),menu=document.getElementById('ev-menu'),mt=document.getElementById('ev-menu-txt');
  function setMenu(open){menu.hidden=!open;mb.setAttribute('aria-expanded',open?'true':'false');mt.textContent=open?'Cerrar':'Menú';root.style.overflow=open?'hidden':'';root.classList.toggle('ev-menu',open)}
  mb.addEventListener('click',function(){setMenu(menu.hidden)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!menu.hidden){setMenu(false);mb.focus()}});
  menu.addEventListener('click',function(e){if(e.target.closest('a'))setMenu(false)});

  function start3d(){
  var canvas=document.getElementById('ev-scene');
  if(!window.THREE)return;
  var renderer;
  try{renderer=new THREE.WebGLRenderer({canvas:canvas,antialias:true})}
  catch(e){return}
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,window.innerWidth<760?1.5:2));
  renderer.setClearColor(0xcccccc,1);
  var scene=new THREE.Scene();
  var camera=new THREE.PerspectiveCamera(44,1,0.1,1500);
  var small=window.innerWidth<760;
  var V3=THREE.Vector3,YEL=0xF5CF00,INK=0x0b0b0b,R=Math.random;

  // ---------- relieve ----------
  function hash(i,j){var s=Math.sin(i*127.1+j*311.7)*43758.5453;return s-Math.floor(s)}
  function vn(x,y){var ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy;
    var ux=fx*fx*(3-2*fx),uy=fy*fy*(3-2*fy);
    var a=hash(ix,iy),b=hash(ix+1,iy),c=hash(ix,iy+1),d=hash(ix+1,iy+1);
    return a+(b-a)*ux+(c-a)*uy+(a-b-c+d)*ux*uy}
  function fbm(x,y){var s=0,a=.5;for(var k=0;k<5;k++){s+=a*vn(x,y);x*=2.03;y*=2.03;a*=.5}return s}
  function ridged(x,y){var s=0,a=.5;for(var k=0;k<5;k++){var n=1-Math.abs(2*vn(x,y)-1);s+=a*n*n;x*=2.1;y*=2.1;a*=.5}return s}
  function gauss(x,z,cx,cz,r){var dx=x-cx,dz=z-cz;return Math.exp(-(dx*dx+dz*dz)/(2*r*r))}
  // ruido con derivadas: cada octava pesa menos donde la pendiente acumulada es fuerte, y eso dibuja barrancos como los de la erosión
  var nV=0,nX=0,nY=0;
  function vnd(x,y){var ix=Math.floor(x),iy=Math.floor(y),fx=x-ix,fy=y-iy;
    var ux=fx*fx*(3-2*fx),uy=fy*fy*(3-2*fy),du=6*fx*(1-fx),dv=6*fy*(1-fy);
    var a=hash(ix,iy),b=hash(ix+1,iy),c=hash(ix,iy+1),d=hash(ix+1,iy+1),k=a-b-c+d;
    nV=a+(b-a)*ux+(c-a)*uy+k*ux*uy;nX=du*((b-a)+k*uy);nY=dv*((c-a)+k*ux)}
  function eroded(x,y){var s=0,a=.5,dx=0,dy=0;
    for(var k=0;k<7;k++){vnd(x,y);dx+=nX;dy+=nY;s+=a*nV/(1+dx*dx+dy*dy);a*=.5;var t=1.6*x-1.2*y;y=1.2*x+1.6*y;x=t}
    return s}
  var PX=0,PZ=-18;
  function H(x,z){
    var wx=x+7*(fbm(x*.03+11,z*.03+4)-.5),wz=z+7*(fbm(x*.03+31,z*.03+17)-.5);
    var dx=wx-PX,dz=wz-PZ,d=Math.sqrt(dx*dx+dz*dz),th=Math.atan2(dz,dx);
    var reach=27*(.7+.5*Math.pow(Math.abs(Math.cos(1.5*th+.4)),1.5));
    var pyr=Math.pow(Math.max(0,1-d/reach),1.25);
    var rg=ridged(wx*.045+3,wz*.045+9),er=eroded(wx*.075+5,wz*.075+2);
    var peak=30*pyr*(.66+.42*rg+.16*er)+7*gauss(x,z,PX,PZ,24);
    var detail=(er-.42)*6.5*(.2+Math.min(1,pyr*2.2)*(1-pyr*.55));
    var corridor=Math.exp(-Math.pow((x-4)/24,2))*ss(-12,18,z);
    var rim=(15*ridged(wx*.032+20,wz*.032+31)+16*eroded(wx*.05+40,wz*.05+9))*ss(40,78,Math.sqrt(x*x+z*z))*(1-corridor);
    var side=14*gauss(x,z,-48,-46,14)*(.5+.6*rg+.5*er)+12*gauss(x,z,52,-40,13)*(.5+.6*rg+.5*er);
    return 4*fbm(x*.035+7,z*.035+3)+er*1.6+peak+detail+rim+side-3.4;
  }
  // malla más densa en el centro (la montaña) y más abierta en los bordes
  var W=180,SEG=small?210:320;
  var tg=new THREE.PlaneGeometry(W,W,SEG,SEG);tg.rotateX(-Math.PI/2);
  var tp=tg.attributes.position,S=new V3(0,-1e9,0);
  function warp(v){var t=v/(W/2);return W/2*(.42*t+.58*t*Math.abs(t))}
  for(var i=0;i<tp.count;i++){
    var x=warp(tp.getX(i)),z=warp(tp.getZ(i)),y=H(x,z);tp.setXYZ(i,x,y,z);
    if(y>S.y&&Math.abs(x-PX)<14&&Math.abs(z-PZ)<14)S.set(x,y,z);
  }
  // rejilla regular de alturas para sombras y colisiones
  var GS=small?130:170,G=GS+1,cell=W/GS,hg=new Float32Array(G*G);
  for(var gj=0;gj<G;gj++)for(var gi=0;gi<G;gi++)hg[gj*G+gi]=H(-W/2+gi*cell,-W/2+gj*cell);
  var SEGg=GS;
  function Hg(x,z){var gx=(x+W/2)/cell,gz=(z+W/2)/cell;
    if(gx<0||gz<0||gx>=SEGg||gz>=SEGg)return -1e9;
    var ix=gx|0,iz=gz|0,fx=gx-ix,fz=gz-iz,o=iz*G+ix;
    return (hg[o]*(1-fx)+hg[o+1]*fx)*(1-fz)+(hg[o+G]*(1-fx)+hg[o+G+1]*fx)*fz}
  // sombras arrojadas y oclusión, calculadas una vez
  var L=new V3(-.66,.5,.36).normalize(),sh=new Float32Array(tp.count*2);
  for(i=0;i<tp.count;i++){
    var vx=tp.getX(i),vy=tp.getY(i),vz=tp.getZ(i),s1=1;
    for(var t=1.2;t<70;t*=1.13){var hh=Hg(vx+L.x*t,vz+L.z*t);if(hh<-1e8)break;
      var dd=(vy+.25+L.y*t-hh)*7/t;if(dd<s1)s1=dd;if(s1<=0){s1=0;break}}
    var av=(Hg(vx+5,vz)+Hg(vx-5,vz)+Hg(vx,vz+5)+Hg(vx,vz-5))/4;if(av<-1e8)av=vy;
    sh[i*2]=Math.max(0,Math.min(1,s1));sh[i*2+1]=Math.max(.45,Math.min(1,.82+(vy-av)*.12));
  }
  tg.setAttribute('aSh',new THREE.BufferAttribute(sh,2));
  tg.computeVertexNormals();

  var GL_NOISE=[
    'float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}',
    'float vnoise(vec2 p){vec2 i=floor(p);vec2 f=fract(p);f=f*f*(3.0-2.0*f);',
    ' return mix(mix(hash(i),hash(i+vec2(1.0,0.0)),f.x),mix(hash(i+vec2(0.0,1.0)),hash(i+vec2(1.0,1.0)),f.x),f.y);}',
    'float fbm(vec2 p){float s=0.0;float a=0.5;for(int i=0;i<4;i++){s+=a*vnoise(p);p=p*2.03+vec2(17.0,9.0);a*=0.5;}return s;}'
  ].join('\n');
  var HAZE='vec3(0.80)';
  var tU={uCam:{value:new V3()},uL:{value:L},uWhite:{value:0},uSnow:{value:8}};
  var terrain=new THREE.Mesh(tg,new THREE.ShaderMaterial({
    uniforms:tU,
    vertexShader:'attribute vec2 aSh;varying vec3 vW;varying vec3 vN;varying vec2 vSh;void main(){vec4 w=modelMatrix*vec4(position,1.0);vW=w.xyz;vN=normal;vSh=aSh;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader:[
      'uniform vec3 uCam;uniform vec3 uL;uniform float uWhite;uniform float uSnow;varying vec3 vW;varying vec3 vN;varying vec2 vSh;',
      GL_NOISE,
      'void main(){',
      ' vec3 n0=normalize(vN);',
      ' vec2 q=vW.xz*0.9;float e=0.3;float f0=fbm(q);float fx=fbm(q+vec2(e,0.0));float fz=fbm(q+vec2(0.0,e));',
      ' vec2 q2=vW.xz*4.3+vW.y*0.7;float g0=fbm(q2);float gx=fbm(q2+vec2(e,0.0));float gz=fbm(q2+vec2(0.0,e));',
      ' vec3 nd=normalize(n0+vec3(f0-fx,0.0,f0-fz)*1.5+vec3(g0-gx,0.0,g0-gz)*0.9);',      // grano de roca a dos escalas
      ' float big=fbm(vW.xz*0.12+3.0);',
      ' float steep=1.0-n0.y;',
      // nieve: por altitud y solo donde la pared la sujeta; borde fino y roto
      ' float alt=smoothstep(-3.0,4.0,vW.y-uSnow+(big-0.5)*11.0);',
      ' float hold=smoothstep(0.50,0.60,nd.y+(g0-0.5)*0.34+(f0-0.5)*0.12);',
      ' float snow=alt*hold;',
      ' snow=max(snow,smoothstep(0.45,0.2,steep)*smoothstep(-6.0,-1.0,vW.y-uSnow)*smoothstep(0.52,0.66,g0)*0.85);', // manchas bajas
      // roca: estrías verticales en las paredes y estratos
      ' float streak=fbm(vec2((vW.x+vW.z)*2.6,vW.y*0.35));',
      ' float strata=sin(vW.y*2.7+big*10.0+f0*3.0)*0.5+0.5;',
      ' float rockv=mix(0.07,0.24,f0)+(streak-0.5)*0.12*smoothstep(0.25,0.6,steep)+strata*0.045+(g0-0.5)*0.08;',
      // glaciar y morrena en el fondo del valle
      ' float flat1=smoothstep(0.22,0.05,steep)*smoothstep(uSnow-1.0,uSnow-7.0,vW.y);',
      ' rockv=mix(rockv,mix(0.26,0.50,g0)+(f0-0.5)*0.2,flat1*0.8);',
      ' vec3 alb=mix(vec3(rockv),vec3(0.95-0.05*g0),snow);',
      ' float diff=max(dot(nd,uL),0.0);',
      ' float wrap=max(dot(nd,uL)*0.5+0.5,0.0);',
      ' vec3 col=alb*(0.23*vSh.y+0.03+diff*vSh.x*1.12);',
      ' col+=snow*(0.09*(1.0-vSh.x)+0.05*wrap*vSh.y);',                                  // la nieve rebota luz en la sombra
      ' col=col*col*(3.0-2.0*col)*0.4+col*0.6;',
      ' float d=distance(vW,uCam);',
      ' float edge=smoothstep(64.0,88.0,max(abs(vW.x),abs(vW.z)));',
      ' float low=1.0+smoothstep(13.0,0.0,vW.y)*0.7;',
      ' col=mix(col,'+HAZE+',max(1.0-exp(-d*0.0098*low),edge));',
      ' col=mix(col,vec3(0.86),clamp(1.0-exp(-d*0.11*uWhite),0.0,1.0)*step(0.001,uWhite));',
      ' gl_FragColor=vec4(col,1.0);',
      '}'].join('\n')
  }));
  scene.add(terrain);
  scene.add(new THREE.AmbientLight(0xffffff,.6));
  var dl=new THREE.DirectionalLight(0xffffff,.6);dl.position.copy(L);scene.add(dl);

  // ---------- cielo: de gris claro en el horizonte a casi negro arriba ----------
  var skyU={uWhite:{value:0}};
  var sky=new THREE.Mesh(new THREE.SphereGeometry(1000,32,20),new THREE.ShaderMaterial({
    uniforms:skyU,side:THREE.BackSide,depthWrite:false,
    vertexShader:'varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    fragmentShader:['uniform float uWhite;varying vec3 vD;',GL_NOISE,
      'void main(){vec3 d=normalize(vD);float t=clamp(d.y,0.0,1.0);',
      ' vec3 c=mix('+HAZE+',vec3(0.085),pow(t,0.4));',
      ' vec2 cp=d.xz/(d.y+0.22);float ci=fbm(cp*vec2(1.1,2.6)+4.0);',
      ' c+=smoothstep(0.48,0.78,ci)*0.11*smoothstep(0.02,0.25,d.y)*(1.0-t);',            // cirros
      ' gl_FragColor=vec4(mix(c,vec3(0.86),uWhite),1.0);}'].join('\n')
  }));
  sky.renderOrder=-2;scene.add(sky);
  var sunDisc=new THREE.Mesh(new THREE.CircleGeometry(22,128),new THREE.MeshBasicMaterial({color:YEL,depthWrite:false,transparent:true}));
  sunDisc.renderOrder=-1;scene.add(sunDisc);
  var rpts=[];for(var ri=0;ri<=160;ri++){var ra=ri/160*Math.PI*2;rpts.push(new V3(Math.cos(ra)*33,Math.sin(ra)*33,0))}
  var sunRing=new THREE.Line(new THREE.BufferGeometry().setFromPoints(rpts),new THREE.LineBasicMaterial({color:YEL,transparent:true,opacity:.7,depthWrite:false}));
  sunRing.renderOrder=-1;sunDisc.add(sunRing);
  var hc=document.createElement('canvas');hc.width=hc.height=256;var hx=hc.getContext('2d');
  var hgr=hx.createRadialGradient(128,128,26,128,128,128);hgr.addColorStop(0,'rgba(245,207,0,.26)');hgr.addColorStop(.35,'rgba(245,207,0,.07)');hgr.addColorStop(1,'rgba(245,207,0,0)');
  hx.fillStyle=hgr;hx.fillRect(0,0,256,256);
  var halo=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(hc),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));
  halo.scale.setScalar(190);halo.renderOrder=-1.5;scene.add(halo);

  // ---------- ruta ----------
  var sx=8,sz=52,rp=[],ry=[],RN=220;
  for(i=0;i<=RN;i++){var t2=i/RN;
    var x2=sx+(S.x-sx)*t2+Math.sin(t2*Math.PI*3)*9*Math.pow(1-t2,.8),z2=sz+(S.z-sz)*t2;
    rp.push(new V3(x2,0,z2));ry.push(i===RN?S.y:H(x2,z2))}
  for(i=0;i<=RN;i++){var acc=0,cn=0;for(var j=-3;j<=3;j++){var o=i+j;if(o>=0&&o<=RN){acc+=ry[o];cn++}}
    rp[i].y=Math.max(acc/cn,ry[i])+.22}
  var curve=new THREE.CatmullRomCurve3(rp),TS=520,RS=6;
  var camps=[{u:0,n:'Campo base · 5.364 m'},{u:.25,n:'Campo 1 · 6.065 m'},{u:.5,n:'Campo 2 · 6.400 m'},{u:.75,n:'Campo 3 · 7.200 m'},{u:1,n:'Cima · 8.849 m'}];
  camps.forEach(function(c){c.p=curve.getPointAt(c.u)});
  var cloudY=camps[2].p.y+1.5;

  var ghost=new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getSpacedPoints(700)),
    new THREE.LineDashedMaterial({color:0xffffff,dashSize:.16,gapSize:.34,transparent:true,opacity:.6}));
  ghost.computeLineDistances();scene.add(ghost);
  // línea de grosor constante en pantalla: fina de cerca y de lejos
  var TR=.1,lineK={value:0};
  function hair(px,color,side){return new THREE.ShaderMaterial({side:side,
    uniforms:{uK:lineK,uPx:{value:px},uC:{value:new THREE.Color(color)}},
    vertexShader:'uniform float uK;uniform float uPx;void main(){vec3 c=position-normal*'+TR.toFixed(2)+';vec4 mv=modelViewMatrix*vec4(c,1.0);float r=max(-mv.z*uK*uPx,0.012);gl_Position=projectionMatrix*modelViewMatrix*vec4(c+normal*r,1.0);}',
    fragmentShader:'uniform vec3 uC;void main(){gl_FragColor=vec4(uC,1.0);}'})}
  var tubeGeo=new THREE.TubeGeometry(curve,TS,TR,RS,false);
  var tubeO=new THREE.Mesh(tubeGeo,hair(1.5,INK,THREE.BackSide));
  var tube=new THREE.Mesh(tubeGeo,hair(.8,YEL,THREE.FrontSide));
  tubeO.frustumCulled=tube.frustumCulled=false;scene.add(tubeO);scene.add(tube);
  var team=[];
  for(i=0;i<3;i++){var m=new THREE.Mesh(new THREE.SphereGeometry(i?.075:.095,12,8),new THREE.MeshBasicMaterial({color:INK}));scene.add(m);team.push(m)}

  // campamentos y bandera
  var tagsEl=document.getElementById('ev-tags'),tentGeo=new THREE.ConeGeometry(.3,.3,4),tentMat=new THREE.MeshLambertMaterial({color:YEL});
  camps.forEach(function(c,idx){
    if(idx<4){
      [[0,0],[.6,.3],[-.45,.5],[.25,-.5]].forEach(function(o,j){
        var px=c.p.x+o[0],pz=c.p.z+o[1];
        var tent=new THREE.Mesh(tentGeo,tentMat);
        tent.position.set(px,H(px,pz)+.14,pz);tent.rotation.y=Math.PI/4+j;tent.scale.setScalar(j?.75:1);scene.add(tent);
      });
    }
    var el=document.createElement('div');el.className='ev-tag';el.textContent=c.n;tagsEl.appendChild(el);c.el=el;
  });
  var PH=1.3;
  scene.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([S.clone(),new V3(S.x,S.y+PH,S.z)]),new THREE.LineBasicMaterial({color:INK})));
  var fg=new THREE.BufferGeometry();fg.setAttribute('position',new THREE.Float32BufferAttribute([0,PH,0, 0,PH-.34,0, .6,PH-.17,0],3));
  var flag=new THREE.Mesh(fg,new THREE.MeshBasicMaterial({color:YEL,side:THREE.DoubleSide}));flag.position.copy(S);scene.add(flag);

  // ---------- mar de nubes: cartelas blandas orientadas a cámara ----------
  var CN=small?240:460,cg=new THREE.InstancedBufferGeometry();
  cg.setAttribute('position',new THREE.Float32BufferAttribute([-.5,-.5,0, .5,-.5,0, .5,.5,0, -.5,.5,0],3));
  cg.setIndex([0,1,2,0,2,3]);
  var cP=new Float32Array(CN*3),cS=new Float32Array(CN*3),k=0,guard=0;
  while(k<CN&&guard<CN*60){guard++;
    var a=R()*Math.PI*2,rr=14+Math.sqrt(R())*92,cx=PX+Math.cos(a)*rr,cz=PZ+Math.sin(a)*rr;
    if(Math.abs(cx-5)<24&&cz>-2)continue;                          // pasillo despejado de la ruta
    var w=18+R()*24;
    cP[k*3]=cx;cP[k*3+1]=cloudY+(R()-.5)*3.5-Math.max(0,rr-70)*.08;cP[k*3+2]=cz;
    cS[k*3]=w;cS[k*3+1]=w*(.34+R()*.2);cS[k*3+2]=R()*100;k++}
  cg.instanceCount=k;
  cg.setAttribute('aPos',new THREE.InstancedBufferAttribute(cP,3));
  cg.setAttribute('aSize',new THREE.InstancedBufferAttribute(cS,3));
  var cU={uCam:{value:new V3()},uTime:{value:0}};
  var clouds=new THREE.Mesh(cg,new THREE.ShaderMaterial({
    uniforms:cU,transparent:true,depthWrite:false,
    vertexShader:[
      'attribute vec3 aPos;attribute vec3 aSize;uniform float uTime;varying vec2 vUv;varying float vSeed;varying float vD;',
      'void main(){',
      ' vec3 right=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);',
      ' vec3 c=aPos;c.x+=sin(uTime*0.05+aSize.z)*1.5;',
      ' vec3 w=c+right*position.x*aSize.x+vec3(0.0,1.0,0.0)*position.y*aSize.y;',
      ' vUv=position.xy+0.5;vSeed=aSize.z;vec4 mv=viewMatrix*vec4(w,1.0);vD=-mv.z;gl_Position=projectionMatrix*mv;',
      '}'].join('\n'),
    fragmentShader:[
      'varying vec2 vUv;varying float vSeed;varying float vD;',
      GL_NOISE,
      'void main(){',
      ' vec2 p=vUv-0.5;float r=length(p*vec2(1.0,1.25));',
      ' float n=fbm(vUv*vec2(3.0,2.0)+vSeed);',
      ' float a=smoothstep(0.5,0.12,r+(n-0.5)*0.28);',
      ' a*=smoothstep(4.0,16.0,vD)*0.9;',
      ' float lightv=mix(0.62,1.0,smoothstep(0.15,0.8,vUv.y+(n-0.5)*0.3));',
      ' vec3 col=mix(vec3(lightv),'+HAZE+',clamp(1.0-exp(-vD*0.008),0.0,1.0)*0.7);',
      ' gl_FragColor=vec4(col,a);',
      '}'].join('\n')
  }));
  clouds.frustumCulled=false;clouds.renderOrder=2;scene.add(clouds);

  // penacho de nieve que el viento arranca de la cumbre
  var PNn=26,pg2=new THREE.InstancedBufferGeometry();
  pg2.setAttribute('position',new THREE.Float32BufferAttribute([-.5,-.5,0, .5,-.5,0, .5,.5,0, -.5,.5,0],3));pg2.setIndex([0,1,2,0,2,3]);
  var pse=new Float32Array(PNn);for(i=0;i<PNn;i++)pse[i]=i/PNn+R()*.03;
  pg2.setAttribute('aSeed',new THREE.InstancedBufferAttribute(pse,1));pg2.instanceCount=PNn;
  var pU={uTime:{value:0},uTop:{value:S.clone()},uA:{value:1}};
  var plume=new THREE.Mesh(pg2,new THREE.ShaderMaterial({
    uniforms:pU,transparent:true,depthWrite:false,
    vertexShader:[
      'attribute float aSeed;uniform float uTime;uniform vec3 uTop;varying vec2 vUv;varying float vT;varying float vS;',
      'void main(){',
      ' float t=fract(aSeed+uTime*0.05);vT=t;vS=aSeed*37.0;',
      ' vec3 right=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]);vec3 up=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]);',
      ' vec3 c=uTop+vec3(1.0,0.0,-0.25)*t*26.0+vec3(0.0,1.0,0.0)*(0.2+t*t*3.0+sin(aSeed*40.0)*t*1.2);',
      ' float sz=1.2+t*11.0;',
      ' vec3 w=c+right*position.x*sz+up*position.y*sz*0.6;',
      ' vUv=position.xy+0.5;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.0);',
      '}'].join('\n'),
    fragmentShader:['uniform float uA;varying vec2 vUv;varying float vT;varying float vS;',GL_NOISE,
      'void main(){float r=length(vUv-0.5);float n=fbm(vUv*3.0+vS);',
      ' float a=smoothstep(0.5,0.1,r+(n-0.5)*0.3)*smoothstep(0.0,0.08,vT)*(1.0-vT)*0.5*uA;',
      ' gl_FragColor=vec4(vec3(0.97),a);}'].join('\n')
  }));
  plume.frustumCulled=false;plume.renderOrder=3;scene.add(plume);

  // ---------- cámara: un encuadre por campamento ----------
  function P(b,x,y,z){return new V3(b.x+x,b.y+y,b.z+z)}
  var c0=camps[0].p,c1=camps[1].p,c2=camps[2].p,c3=camps[3].p;
  var K=[
    {p:P(c0,-9.4,7.5,16),t:P(c0,0,1.2,0).lerp(S,.34)},        // base: la montaña entera
    {p:P(c1,8,2.6,11),t:P(c1,0,1,0).lerp(S,.42)},             // campo 1: desde abajo, la pared encima
    {p:P(c2,11,4.6,17),t:P(c2,-1.5,2.2,-6)},                     // campo 2: dentro de la nube, solo la cuerda
    {p:P(c3,32,8,26),t:P(c3,-4,5,-6)},                        // campo 3: la arista sobre el mar de nubes
    {p:P(S,24,5,92),t:P(S,3,-12,0)}                           // cima: plano general con el sol detrás
  ];
  var vw=1,vh=1,pull=1;
  function resize(){
    vw=stage.clientWidth;vh=stage.clientHeight;
    renderer.setSize(vw,vh,false);
    camera.aspect=vw/vh;camera.fov=vw<760?60:44;pull=vw<760?1.18:1;
    if(vw<760)camera.setViewOffset(vw,vh,0,Math.round(vh*.17),vw,vh);
    else camera.setViewOffset(vw,vh,-Math.round(vw*.1),Math.round(vh*.05),vw,vh);
    camera.updateProjectionMatrix();
    lineK.value=2*Math.tan(camera.fov*Math.PI/360)/vh;
  }
  window.addEventListener('resize',resize);resize();

  // cierre: el sol se convierte en el punto del logo
  var outro=document.getElementById('ev-outro'),sunDot=document.getElementById('ev-dot');
  var oLogo=outro.querySelector('.ev-outro-logo');
  var oDot=oLogo.querySelector('.ev-ly'),oLetters=[].slice.call(oLogo.querySelectorAll('.ev-lw'));oDot.style.opacity=0;
  var upV=new V3(),sv=new V3();

  var mx=0,my=0;
  window.addEventListener('pointermove',function(e){mx=e.clientX/window.innerWidth-.5;my=e.clientY/window.innerHeight-.5},{passive:true});

  var still=window.matchMedia&&window.matchMedia('(prefers-reduced-motion:reduce)').matches;
  var cur=scrollU(),pmx=0,pmy=0,t0=performance.now(),tgt=new V3(),pos=new V3(),hp=new V3(),pv=new V3();
  var shown=false;
  function frame(now){
    if(!evVisible){requestAnimationFrame(frame);return}
    var time=still?0:(now-t0)/1000;
    cur+=(scrollU()-cur)*(still?1:.07);
    var sAll=Math.min(1,Math.max(0,cur))*5,u=Math.min(1,sAll/4),ot=ss(.1,.85,Math.max(0,sAll-4));
    pmx+=(mx-pmx)*.05;pmy+=(my-pmy)*.05;

    curve.getPointAt(u,hp);
    for(var q=0;q<3;q++)curve.getPointAt(Math.max(0,u-q*.006),team[q].position);
    tubeGeo.setDrawRange(0,Math.floor(u*TS)*RS*6);

    var seg=Math.min(Math.floor(u*4),3),f=ss(.08,.92,u*4-seg);
    tgt.copy(K[seg].t).lerp(K[seg+1].t,f);
    pos.copy(K[seg].p).lerp(K[seg+1].p,f);
    pos.y+=Math.sin(f*Math.PI)*4;
    pos.sub(tgt).multiplyScalar(pull).add(tgt);
    pos.x+=pmx*2.2+Math.sin(time*.25)*.35;pos.y+=-pmy*1.4+Math.cos(time*.2)*.25;
    pos.y=Math.max(pos.y,H(pos.x,pos.z)+2);
    camera.position.copy(pos);camera.lookAt(tgt);camera.updateMatrixWorld();

    var white=ss(.37,.47,u)*(1-ss(.55,.66,u));                      // la niebla del campo 2
    tU.uCam.value.copy(pos);tU.uWhite.value=white;skyU.uWhite.value=white;
    cU.uCam.value.copy(pos);cU.uTime.value=time;pU.uTime.value=time+20;pU.uA.value=1-white;
    sky.position.copy(pos);
    sunDisc.position.set(S.x-10,S.y-40+52*ss(.45,1,u),-190);sunDisc.lookAt(pos);
    halo.position.copy(sunDisc.position);
    sunDisc.visible=halo.visible=white<.5&&ot<.03;
    outro.style.opacity=ss(0,.75,ot).toFixed(3);
    if(ot>=.03){
      sv.copy(sunDisc.position).project(camera);var sxp=(sv.x*.5+.5)*vw,syp=(-sv.y*.5+.5)*vh;
      upV.set(0,1,0).applyQuaternion(camera.quaternion).multiplyScalar(22).add(sunDisc.position).project(camera);
      var sr=Math.abs((-upV.y*.5+.5)*vh-syp),rc=oDot.getBoundingClientRect(),s0=stage.getBoundingClientRect(),e=ss(0,1,ot);
      var dw=2*sr+(rc.width-2*sr)*e,dh=2*sr+(rc.height-2*sr)*e;
      var dx=sxp+(rc.left-s0.left+rc.width/2-sxp)*e,dy=syp+(rc.top-s0.top+rc.height/2-syp)*e;
      sunDot.style.opacity=1;sunDot.style.width=dw.toFixed(1)+'px';sunDot.style.height=dh.toFixed(1)+'px';
      sunDot.style.borderRadius=(50-32*e).toFixed(1)+'%';
      sunDot.style.transform='translate('+(dx-dw/2).toFixed(1)+'px,'+(dy-dh/2).toFixed(1)+'px)';
    }else sunDot.style.opacity=0;
    for(var li=0;li<oLetters.length;li++)oLetters[li].style.opacity=ss(.45+li*.06,.8+li*.04,ot).toFixed(3);
    flag.rotation.y=Math.sin(time*2.2)*.25;

    for(var c=0;c<camps.length;c++){var cp=camps[c];
      pv.set(cp.p.x,cp.p.y+(c===4?PH+.5:1.6),cp.p.z);
      var dcam=pv.distanceTo(pos);
      pv.project(camera);
      var vis=pv.z<1&&Math.abs(pv.x)<1.05&&Math.abs(pv.y)<1.05?Math.min(1,Math.max(0,1.5-dcam/120)):0;
      if(white>0&&dcam>14)vis*=1-white;
      vis*=1-ss(0,.4,ot);if(c===4)vis*=1-ss(.82,.94,u);
      cp.el.style.opacity=vis.toFixed(2);
      cp.el.style.transform='translate('+((pv.x*.5+.5)*vw).toFixed(1)+'px,'+((-pv.y*.5+.5)*vh).toFixed(1)+'px) translate(-50%,-100%)';
    }
    renderer.render(scene,camera);
    if(!shown){shown=true;canvas.classList.add('ev-ready')}
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  }
  setTimeout(start3d,80);
})();
