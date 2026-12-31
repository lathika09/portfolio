export type MascotPose =
  | "default"
  | "laptop"
  | "thinking"
  | "waving"
  | "celebrating"
  | "pointing"
  | "welcoming";

export interface MascotPoseConfig {
  id: MascotPose;
  label: string;
  alt: string;
  assetPath: string;
  defaultBubble: string;
}

export const mascotAssetsReady = true;
export const mascotHeroImage = "/images/profile/lathika-mascot.png";

export const mascotPoses: Record<MascotPose, MascotPoseConfig> = {
  default: {
    id: "default",
    label: "Lathika",
    alt: "Custom illustrated developer mascot of Lathika Kotian working on a laptop with React, Next.js, and Full Stack books",
    assetPath: mascotHeroImage,
    defaultBubble: "Hi, I'm Lathika!",
  },
  waving: {
    id: "waving",
    label: "Hello",
    alt: "Custom illustrated developer mascot of Lathika Kotian welcoming visitors",
    assetPath: mascotHeroImage,
    defaultBubble: "Software Developer at SharpSuite · Building Invocreto.",
  },
  laptop: {
    id: "laptop",
    label: "Coding",
    alt: "Custom illustrated developer mascot of Lathika Kotian working on a laptop",
    assetPath: mascotHeroImage,
    defaultBubble: "From Figma UI design to responsive frontend code.",
  },
  thinking: {
    id: "thinking",
    label: "Explore",
    alt: "Custom illustrated developer mascot of Lathika Kotian introducing projects",
    assetPath: mascotHeroImage,
    defaultBubble: "Professional company projects & personal builds.",
  },
  pointing: {
    id: "pointing",
    label: "Inspect",
    alt: "Custom illustrated developer mascot of Lathika Kotian highlighting technologies",
    assetPath: mascotHeroImage,
    defaultBubble: "Explore how frontend connects with backend APIs.",
  },
  celebrating: {
    id: "celebrating",
    label: "Achievements",
    alt: "Custom illustrated developer mascot of Lathika Kotian celebrating accomplishments",
    assetPath: mascotHeroImage,
    defaultBubble: "Recognized across awards, research & hackathons.",
  },
  welcoming: {
    id: "welcoming",
    label: "Connect",
    alt: "Custom illustrated developer mascot of Lathika Kotian inviting visitors to connect",
    assetPath: mascotHeroImage,
    defaultBubble: "Have an idea? Say hello!",
  },
};
