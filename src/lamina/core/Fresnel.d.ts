import { FresnelProps, BlendMode } from '../types';
import { ColorRepresentation, IUniform } from 'three';
import Abstract from './Abstract';
export default class Fresnel extends Abstract {
    name: string;
    mode: BlendMode;
    protected uuid: string;
    uniforms: {
        [key: string]: IUniform<any>;
    };
    constructor(props?: FresnelProps);
    getVertexVariables(): string;
    getVertexBody(e: string): string;
    getFragmentVariables(): string;
    getFragmentBody(e: string): string;
    set alpha(v: number);
    get alpha(): number;
    set color(v: ColorRepresentation);
    get color(): ColorRepresentation;
    set bias(v: number);
    get bias(): number;
    set intensity(v: number);
    get intensity(): number;
    set power(v: number);
    get power(): number;
}
