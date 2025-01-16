import { IUniform } from 'three';
import { BlendMode } from '../types';
export default abstract class Abstract {
    protected abstract uuid: string;
    protected abstract name: string;
    protected abstract mode: BlendMode;
    abstract uniforms: {
        [key: string]: IUniform<any>;
    };
    abstract getFragmentVariables(): string;
    abstract getFragmentBody(e?: string): string;
    static genID(): string;
    getBlendMode(type: number, a: string, b: string): string | undefined;
    getVertexVariables(): string;
    getVertexBody(e?: string): string;
}
