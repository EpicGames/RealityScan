// © 2026 Epic Games, Inc. RealityScan® is a trademark of Epic Games, Inc.
// This tool is provided under the RealityScan End User License Agreement:
// https://www.realityscan.com/eula

// Face layouts for equirectangular -> perspective conversion.
// Each layout: { label, description, defaultFov, faces: [{ name, yaw, pitch }] }.
// yaw   = rotation around vertical axis (0 = front, 90 = right) in degrees.
// pitch = vertical rotation (+up, -down) in degrees.
// FOV is selected at runtime in the UI; each layout exposes a sensible default.
//
// New layouts can be appended to this object — the UI will pick them up.

const LAYOUTS = {
    cubemap: {
        label: "Standard cubemap",
        description: "Six axis-aligned cube faces (front, right, back, left, up, down).",
        defaultFov: 90,
        faces: [
            { name: "front", yaw: 0,   pitch: 0   },
            { name: "right", yaw: 90,  pitch: 0   },
            { name: "back",  yaw: 180, pitch: 0   },
            { name: "left",  yaw: 270, pitch: 0   },
            { name: "up",    yaw: 0,   pitch: 90  },
            { name: "down",  yaw: 0,   pitch: -90 },
        ],
    },
};
