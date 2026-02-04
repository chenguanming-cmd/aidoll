declare module 'ogl' {
  export class Renderer { constructor(opts?: any); gl: any; setSize(w:number,h:number):void; }
  export class Triangle { constructor(gl:any); }
  export class Program { constructor(gl:any, opts:any); uniforms: Record<string, any>; }
  export class Mesh { constructor(gl:any, opts:any); }
}
