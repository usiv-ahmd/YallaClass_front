// src/components/student/AvatarCharacter.jsx
import { memo, useId, useMemo } from "react";
import { SHOUSHA, ROBOT, FOX, PANDA, LION, ALIEN, CAT, DOG, UNICORN } from "../../assets/avater.js";
import "../../styles/shousha.css";

function darkenColor(hex, percent = 20) {
  if (!hex || hex.length < 7) return null;
  let r = parseInt(hex.slice(1, 3), 16);
  let g = parseInt(hex.slice(3, 5), 16);
  let b = parseInt(hex.slice(5, 7), 16);
  r = Math.floor(r * (1 - percent / 100));
  g = Math.floor(g * (1 - percent / 100));
  b = Math.floor(b * (1 - percent / 100));
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

const AVATAR_SVGS = {
  SHOUSHA: SHOUSHA.svg,
  ROBOT: ROBOT.svg,
  FOX: FOX.svg,
  PANDA: PANDA.svg,
  LION: LION.svg,
  ALIEN: ALIEN.svg,
  CAT: CAT.svg,
  DOG: DOG.svg,
  UNICORN: UNICORN.svg,
};

function AvatarCharacter({ 
  preset, 
  className, 
  hairColor, 
  mode = "full", 
  size = 120, 
  state = "idle", 
  title 
}) {
  const uid = useId().replace(/:/g, "");
  const clipId = `eyeclip-${uid}`;

  const html = useMemo(() => {
    let s = AVATAR_SVGS[preset] || AVATAR_SVGS.SHOUSHA;

    s = s.replace(/data-state="[^"]*"/g, `data-state="${state}"`);
    
    s = s.replace(/id="eyeclip"/g, `id="${clipId}"`);
    s = s.replace(/url\(#eyeclip\)/g, `url(#${clipId})`);

    if (mode === "avatar") {
      if (preset === "SHOUSHA") {
        s = s.replace(/viewBox="[^"]*"/, 'viewBox="82 52 236 236"');
      } else {
        s = s.replace(/viewBox="[^"]*"/, 'viewBox="25 25 150 150"');
      }
    }

    return s;
  }, [clipId, mode, state, preset]);

  const hairDarkColor = hairColor ? darkenColor(hairColor, 20) : null;

  const hostStyle = {
    "--shousha-size": `${size}px`,
    ...(hairColor ? { "--hair": hairColor } : {}),
    ...(hairDarkColor ? { "--hair-d": hairDarkColor } : {}),
  };

  return (
    <span 
      aria-label={title || preset} 
      className={`shousha-host shousha-host--${mode} ${className}`.trim()} 
      dangerouslySetInnerHTML={{ __html: html }} 
      role="img" 
      style={hostStyle}
    />
  );
}

export default memo(AvatarCharacter);