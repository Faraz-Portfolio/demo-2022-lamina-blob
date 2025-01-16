import Abstract from './Abstract';
import { ColorRepresentation, IUniform } from 'three';
import { BaseProps, BlendMode } from '../types';
export default class Base extends Abstract {
    name: string;
    mode: BlendMode;
    protected uuid: string;
    uniforms: {
        [key: string]: IUniform<any>;
    };
    constructor(props?: BaseProps);
    getFragmentVariables(): string;
    getFragmentBody(e: string): string;
    set color(v: ColorRepresentation);
    get color(): ColorRepresentation;
    set alpha(v: number);
    get alpha(): number;
}
