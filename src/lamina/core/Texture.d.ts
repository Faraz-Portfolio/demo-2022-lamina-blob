import { IUniform, Texture as TextureType } from 'three';
import { BlendMode, TextureProps } from '../types';
import Abstract from './Abstract';
export default class Texture extends Abstract {
    name: string;
    mode: BlendMode;
    protected uuid: string;
    uniforms: {
        [key: string]: IUniform<any>;
    };
    constructor(props?: TextureProps);
    getVertexVariables(): string;
    getVertexBody(e: string): string;
    getFragmentVariables(): string;
    getFragmentBody(e: string): string;
    set alpha(v: number);
    get alpha(): number;
    set map(v: TextureType);
    get map(): TextureType;
}
