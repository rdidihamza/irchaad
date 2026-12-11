// Small shared WebGL studio for the five stylised team busts.
function createTeamStudio() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 512;
  const gl = canvas.getContext('webgl', {alpha: false, antialias: true});
  if (!gl) return null;

  function shader(type, source) {
    const result = gl.createShader(type);
    gl.shaderSource(result, source);
    gl.compileShader(result);
    if (!gl.getShaderParameter(result, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(result));
    return result;
  }
  const program = gl.createProgram();
  gl.attachShader(program, shader(gl.VERTEX_SHADER, `
    attribute vec3 point;
    uniform mat4 model;
    uniform vec3 size;
    varying vec3 normal;
    varying vec3 position;
    void main() {
      position = (model * vec4(point * size, 1.)).xyz;
      normal = mat3(model) * (point / size);
      float depth = 5.5 - position.z;
      gl_Position = vec4(position.xy * 3.85, depth - 1.0, depth);
    }`));
  gl.attachShader(program, shader(gl.FRAGMENT_SHADER, `
    precision mediump float;
    varying vec3 normal;
    varying vec3 position;
    uniform vec3 pigment;
    void main() {
      vec3 n = normalize(normal);
      vec3 light = normalize(vec3(-.5,.8,1.));
      vec3 view = normalize(vec3(0.,0.,5.5)-position);
      float key = max(0., dot(n,light));
      float rim = pow(1.-max(0.,dot(n,view)),3.);
      float gloss = pow(max(0.,dot(n,normalize(light+view))),32.);
      gl_FragColor = vec4(pigment*(.69+.34*key+.08*n.y)+.10*gloss+.09*rim,1.);
    }`));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);

  const vertices = [], indices = [];
  for (let y=0; y<=24; y++) {
    const latitude = y*Math.PI/24;
    for (let x=0; x<=32; x++) {
      const longitude = x*Math.PI/16;
      vertices.push(Math.sin(latitude)*Math.cos(longitude), Math.cos(latitude), Math.sin(latitude)*Math.sin(longitude));
      if (y<24 && x<32) {
        const i=y*33+x;
        indices.push(i,i+33,i+1,i+1,i+33,i+34);
      }
    }
  }
  function buffer(target, data) {
    gl.bindBuffer(target,gl.createBuffer());
    gl.bufferData(target,data,gl.STATIC_DRAW);
  }
  buffer(gl.ARRAY_BUFFER,new Float32Array(vertices));
  const point = gl.getAttribLocation(program,'point');
  gl.vertexAttribPointer(point,3,gl.FLOAT,false,0,0);
  gl.enableVertexAttribArray(point);
  buffer(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices));
  gl.enable(gl.DEPTH_TEST);
  gl.clearColor(.57,.85,.96,1);
  const uniforms = Object.fromEntries(['model','size','pigment'].map(k=>[k,gl.getUniformLocation(program,k)]));
  const identity = [1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];
  // Compose rigid local frames. Children inherit their parent's position and rotation.
  function joint(parent,x,y,z,roll=0,yaw=0,pitch=0) {
    const a=Math.cos(roll), b=Math.sin(roll), c=Math.cos(yaw), d=Math.sin(yaw);
    const e=Math.cos(pitch), f=Math.sin(pitch);
    const local=[a*c,b*c,-d,0,a*d*f-b*e,b*d*f+a*e,c*f,0,a*d*e+b*f,b*d*e-a*f,c*e,0,x,y,z,1];
    const out=new Float32Array(16);
    for(let col=0;col<4;col++) for(let row=0;row<4;row++)
      for(let k=0;k<4;k++) out[col*4+row]+=parent[k*4+row]*local[col*4+k];
    return out;
  }
  const skin=[.92,.67,.49], hair=[.17,.11,.10], ink=[.095,.12,.16], white=[1,.98,.94];
  const uniformsBlue=[[.12,.15,.20],[.04,.49,.54],[.12,.22,.39],[.17,.28,.46],[.12,.23,.37]];
  function oval(parent,x,y,z,w,h,d,color,roll=0) {
    gl.uniformMatrix4fv(uniforms.model,false,joint(parent,x,y,z,roll));
    gl.uniform3f(uniforms.size,w,h,d);
    gl.uniform3fv(uniforms.pigment,color);
    gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);
  }
  return function render(member,t) {
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    const swing=Math.sin(t*7);
    const body=joint(identity,-.16,-.05,0,0,-.10+.055*Math.sin(t*2));
    const coat=uniformsBlue[member], scarf=[.46,.71,.88];
    oval(body,0,-1.04,0,.82,.76,.42,coat);
    oval(body,0,-.39,0,.21,.30,.20,skin);
    const head=joint(body,0,.28,.02,.025*Math.sin(t*2),.065*Math.sin(t*2),.025*Math.cos(t*2));
    const longHair=member<2, hijab=member===3, beard=member===2||member===4;
    oval(head,0,.04,-.11,.515,longHair||hijab?.75:.63,.40,hijab?scarf:hair);
    oval(head,0,-.015,.055,.458,.565,.405,skin);
    for(const side of [-1,1]) {
      if(longHair||hijab) oval(head,side*.423,-.23,-.035,.14,.45,.21,hijab?scarf:hair,side*.12);
      else oval(head,side*.447,-.02,.04,.084,.12,.075,skin);
      oval(head,side*.175,.056,.414,.087,.092,.049,white);
      oval(head,side*.17,.052,.456,.047,.059,.025,hair);
      oval(head,side*.17-.012,.074,.477,.013,.014,.008,white);
      oval(head,side*.178,.188,.386,.093,.025,.028,hair,-side*.08);
    }
    oval(head,0,-.073,.461,.071,.088,.076,skin);
    if(beard) oval(head,0,-.335,.24,.286,.157,.103,hair);
    // Soft curved smile follows the surface of the face.
    for(let j=-5;j<=5;j++) {
      const u=j/5;
      oval(head,u*.123,-.235+.039*u*u,.422-.024*u*u,.023,.014,.012,[.43,.20,.17]);
    }
    if(hijab) {
      oval(head,0,.424,.083,.441,.185,.31,scarf,-.06);
      oval(body,0,-.42,.14,.38,.19,.31,scarf,-.18);
    } else {
      oval(head,-.13,.411,.12,.355,.202,.305,hair,.32);
      oval(head,.22,.397,.095,.249,.165,.25,hair,-.38);
      if(member===4) for(let j=0;j<7;j++)
        oval(head,(j-3)*.109,.485+.071*Math.cos((j-3)*.65),.16,.118,.124,.16,hair);
    }
    if(member===0) {
      const gold=[.69,.50,.29];
      for(const side of [-1,1]) for(let j=0;j<36;j++) {
        const a=j*Math.PI/18;
        oval(head,side*.18+.143*Math.cos(a),.062+.118*Math.sin(a),.48,.015,.015,.014,gold);
      }
      oval(head,0,.078,.478,.054,.011,.012,gold);
    }
    const shoulder=joint(body,.50,-.60,.02,1.42+.045*swing,0,-.10);
    oval(shoulder,0,-.25,0,.162,.34,.16,coat);
    const elbow=joint(shoulder,0,-.49,0,-1.50+.10*swing,.12,.31);
    oval(elbow,0,.31,.04,.127,.39,.14,coat);
    const wrist=joint(elbow,0,.66,.06,.22*swing,.26*Math.cos(t*7),.10);
    oval(wrist,0,.11,0,.126,.17,.071,skin);
    for(let j=0;j<4;j++) oval(wrist,(j-1.5)*.058,.282-Math.abs(j-1.3)*.021,0,.029,.109-Math.abs(j-1.3)*.011,.034,skin,(1.5-j)*.108);
    oval(wrist,-.128,.138,.018,.041,.101,.041,skin,.55);
    return canvas;
  };
}
