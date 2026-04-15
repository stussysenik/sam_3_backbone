export interface SmplXParams {
        betas: number[];
        body_pose: number[][]; // 21 joints * 3 (axis-angle) or simplified
        global_orient: number[];
        transl: number[];
        expression?: number[];
}

export interface SegmentationResult {
        maskId: string;
        label: string;
        confidence: number;
        smplx: SmplXParams;
}

// Mocking a breakdancing freeze pose (roughly)
export const MOCK_BREAKDANCER_POSE: SegmentationResult = {
        maskId: "mask_001",
        label: "Breakdancer_V1",
        confidence: 0.985,
        smplx: {
                // 10 shape parameters
                betas: [0.2, -0.4, 0.1, 0, 0, 0.5, 0, -0.1, 0.05, 0],

                // Global orientation (root rotation)
                global_orient: [0.1, 3.14, 0],

                // Translation in 3D space
                transl: [0, 0.5, -2.0],

                // Simplified Body Pose (usually 21 joints * 3 floats in axis-angle)
                // Just putting some dummy data here to visualize the JSON structure
                body_pose: [
                        [0.1, 0, 0], [0, 0.5, 0], [-0.2, 0, 0], // Spine
                        [1.5, 0, 0], [-1.5, 0, 0], // Shoulders (arms up/out)
                        [0, 0, 0], [0, 0, 0], // Elbows
                        [0, 0, 0], [0, 0, 0], // Wrists
                        [0.5, 0.2, 0], [-0.5, 0.2, 0], // Hips (legs splayed)
                        [0.2, 0, 0], [0.2, 0, 0], // Knees
                        [0, 0, 0], [0, 0, 0], // Ankles
                        // ... more joints
                ],

                expression: [0, 0.5, 0, 0, 0, 0, 0, 0, 0, 0] // Smiling? straining?
        }
};
