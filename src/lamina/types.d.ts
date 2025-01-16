import { ColorRepresentation, Texture, Vector3 } from 'three';
export declare const BlendModes: {
    [key: string]: number;
};
export declare type BlendMode = keyof typeof BlendModes;
export declare const NoiseTypes: {
    [key: string]: number;
};
export declare type NoiseType = keyof typeof NoiseTypes;
export declare const MappingTypes: {
    [key: string]: number;
};
export declare type MappingType = keyof typeof MappingTypes;
export interface BaseProps {
    color?: ColorRepresentation;
    alpha?: number;
    mode?: BlendMode;
}
export interface DepthProps {
    colorA?: ColorRepresentation;
    colorB?: ColorRepresentation;
    alpha?: number;
    mode?: BlendMode;
    near?: number;
    far?: number;
    origin?: Vector3;
    isVector?: boolean;
}
export interface GradientProps {
    colorA?: ColorRepresentation;
    colorB?: ColorRepresentation;
    alpha?: number;
    mode?: BlendMode;
    a?: Vector3;
    b?: Vector3;
    angle?: Vector3;
}
export interface FresnelProps {
    color?: ColorRepresentation;
    alpha?: number;
    mode?: BlendMode;
    power?: number;
    intensity?: number;
    bias?: number;
}
export interface NoiseProps {
    colorA?: ColorRepresentation;
    colorB?: ColorRepresentation;
    alpha?: number;
    mode?: BlendMode;
    scale?: number;
    type?: NoiseType;
    mapping?: MappingType;
    vertex?: boolean;
    offset?: Vector3;
    strength?: number;
}
export interface NormalsProps {
    alpha?: number;
    mode?: BlendMode;
    direction?: Vector3;
}
export interface TextureProps {
    alpha?: number;
    mode?: BlendMode;
    map?: Texture;
}
