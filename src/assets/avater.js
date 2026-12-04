// src/data/avatar.js
export const SHOUSHA = {
  svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-40 -56 480 556" class="avatar-svg avatar-shousha" data-state="idle" role="img" aria-label="شوشة، مساعد يلا كلاس">
  <defs>
    <clipPath id="eyeclip">
      <ellipse rx="24" ry="27"/>
    </clipPath>
  </defs>
  
  <!-- Ground -->
  <ellipse class="avatar-fx-ground" cx="200" cy="478" rx="92" ry="12" fill="#0B1F2A" opacity=".3"/>
  
  <!-- FX Container -->
  <g class="avatar-fx-container">
    <g class="avatar-fx avatar-fx-halo">
      <g class="spin">
        <polygon class="halo-poly" points="200.0,40.0 231.2,91.1 279.6,55.8 288.9,115.0 347.1,100.9 333.0,159.1 392.2,168.4 356.9,216.8 408.0,248.0 356.9,279.2 392.2,327.6 333.0,336.9 347.1,395.1 288.9,381.0 279.6,440.2 231.2,404.9 200.0,456.0 168.8,404.9 120.4,440.2 111.1,381.0 52.9,395.1 67.0,336.9 7.8,327.6 43.1,279.2 -8.0,248.0 43.1,216.8 7.8,168.4 67.0,159.1 52.9,100.9 111.1,115.0 120.4,55.8 168.8,91.1" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
      </g>
    </g>
    <g class="avatar-fx avatar-fx-lines">
      <line x1="356" y1="240" x2="452" y2="240" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
      <line x1="348" y1="288" x2="457" y2="323" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
      <line x1="326" y1="332" x2="433" y2="409" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
      <line x1="292" y1="366" x2="348" y2="444" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
      <line x1="248" y1="388" x2="283" y2="497" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
      <line x1="200" y1="396" x2="200" y2="528" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
      <line x1="152" y1="388" x2="122" y2="480" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
      <line x1="108" y1="366" x2="41" y2="458" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
      <line x1="74" y1="332" x2="-33" y2="409" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
      <line x1="52" y1="288" x2="-40" y2="318" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
      <line x1="44" y1="240" x2="-70" y2="240" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
      <line x1="52" y1="192" x2="-74" y2="151" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
      <line x1="74" y1="148" x2="-4" y2="92" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
      <line x1="108" y1="114" x2="41" y2="22" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
      <line x1="152" y1="92" x2="111" y2="-34" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
      <line x1="200" y1="84" x2="200" y2="-12" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
      <line x1="248" y1="92" x2="283" y2="-17" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
      <line x1="292" y1="114" x2="369" y2="7" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
      <line x1="326" y1="148" x2="404" y2="92" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
      <line x1="348" y1="192" x2="457" y2="157" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
    </g>
  </g>

  <!-- Rig (Base Body) -->
  <g class="avatar-rig">
    
    <!-- Body -->
    <g class="avatar-body">
      <g class="avatar-legs">
        <g class="leg legL">
          <path d="M172 384 L170 440" stroke="#0B1F2A" stroke-width="42" stroke-linecap="round"/>
          <path d="M172 384 L170 440" stroke="#0A8C80" stroke-width="28" stroke-linecap="round"/>
          <path d="M146 446 Q146 428 172 428 Q196 428 198 448 Q198 466 176 466 L150 466 Q146 466 146 458 Z" fill="#fff" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
          <path d="M149 457 L195 457" stroke="#FF5A5F" stroke-width="8" stroke-linecap="round"/>
        </g>
        <g class="leg legR">
          <path d="M228 384 L230 440" stroke="#0B1F2A" stroke-width="42" stroke-linecap="round"/>
          <path d="M228 384 L230 440" stroke="#0A8C80" stroke-width="28" stroke-linecap="round"/>
          <path d="M254 446 Q254 428 228 428 Q204 428 202 448 Q202 466 224 466 L250 466 Q254 466 254 458 Z" fill="#fff" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
          <path d="M251 457 L205 457" stroke="#FF5A5F" stroke-width="8" stroke-linecap="round"/>
        </g>
      </g>
      <g class="avatar-torso">
        <path d="M142 282 Q200 262 258 282 L268 388 Q200 402 132 388 Z" fill="#2F80ED" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
        <path d="M158 362 Q200 374 242 362 L248 392 Q200 404 152 392 Z" fill="#2569C9" stroke="#0B1F2A" stroke-width="5" stroke-linejoin="round"/>
        <polygon points="200.0,310.0 204.2,319.8 214.1,315.9 210.2,325.8 220.0,330.0 210.2,334.2 214.1,344.1 204.2,340.2 200.0,350.0 195.8,340.2 185.9,344.1 189.8,334.2 180.0,330.0 189.8,325.8 185.9,315.9 195.8,319.8" fill="#FFD23F" stroke="#0B1F2A" stroke-width="4" stroke-linejoin="round"/>
        <path d="M186 290 L184 320 M214 290 L216 320" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
      </g>
    </g>

    <!-- Head -->
    <g class="avatar-head">
      <g class="avatar-hair">
        <polygon class="avatar-color-primary" points="200.0,49.6 210.8,102.5 235.5,49.5 231.6,107.9 266.9,65.5 251.7,116.1 287.5,93.1 268.7,129.5 303.8,119.2 280.9,147.2 312.3,147.1 286.7,167.5 317.9,174.2 293.8,188.0 309.3,200.8 287.5,208.7 310.7,228.3 283.7,230.2 296.7,252.2 268.2,246.1 282.3,277.2 250.6,258.4 256.8,291.9 232.1,269.3 226.4,291.1 210.8,273.3 200.0,296.7 188.7,277.4 173.4,291.6 167.3,270.9 144.9,288.9 148.3,260.0 122.4,272.2 133.3,244.8 110.2,247.5 120.3,228.2 88.5,228.6 111.3,209.0 87.6,201.1 107.7,188.0 81.7,174.2 112.1,167.2 76.6,143.0 117.6,146.5 93.4,117.3 130.9,129.2 107.4,87.6 146.5,113.6 131.6,62.8 167.9,106.7 163.2,44.5 189.2,102.7" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
        <polygon class="avatar-color-secondary" points="217.4,89.5 230.7,118.5 261.1,108.9 259.5,140.7 290.9,146.3 274.7,173.8 299.9,193.4 272.7,210.1 285.9,239.2 254.1,241.4 252.3,273.2 223.1,260.4 206.7,287.8 186.8,262.8 159.6,279.5 153.5,248.1 121.7,250.2 130.9,219.7 101.8,206.7 124.1,183.9 104.3,158.9 134.7,149.1 128.8,117.8 160.2,123.2 169.6,92.7 194.9,112.2" opacity=".5"/>
      </g>
      
      <ellipse cx="124" cy="204" rx="13" ry="17" fill="#F0B084" stroke="#0B1F2A" stroke-width="6"/>
      <ellipse cx="276" cy="204" rx="13" ry="17" fill="#F0B084" stroke="#0B1F2A" stroke-width="6"/>
      
      <!-- Accessories -->
      <g class="avatar-accessory avatar-pencil" transform="rotate(-24 280 170)">
        <rect x="268" y="112" width="13" height="70" rx="3" fill="#FFD23F" stroke="#0B1F2A" stroke-width="5"/>
        <path d="M268 112 L274.5 94 L281 112 Z" fill="#F4D9B5" stroke="#0B1F2A" stroke-width="5" stroke-linejoin="round"/>
        <rect x="268" y="170" width="13" height="12" rx="2" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="5"/>
      </g>

      <!-- Face -->
      <ellipse cx="200" cy="198" rx="78" ry="72" fill="#F0B084" stroke="#0B1F2A" stroke-width="7"/>
      <ellipse cx="148" cy="228" rx="14" ry="9" fill="#FF5A5F" opacity=".35"/>
      <ellipse cx="252" cy="228" rx="14" ry="9" fill="#FF5A5F" opacity=".35"/>
      <path class="avatar-color-primary" d="M130 236 L116 262 L142 252 L146 276 L166 256 L178 282 L192 260 L208 284 L222 260 L240 280 L248 254 L268 270 L266 246 L286 250 L270 226 Q200 262 130 236 Z" stroke="#0B1F2A" stroke-width="6" stroke-linejoin="round"/>
      <path class="avatar-color-primary fringe" d="M128 150 L112 112 L150 128 L158 84 L184 120 L204 70 L224 118 L252 82 L258 128 L290 108 L274 152 Q200 128 128 150 Z" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
      
      <g class="avatar-brows">
        <g class="browL">
          <path d="M142 160 Q162 146 186 158" fill="none" stroke="#0B1F2A" stroke-width="9" stroke-linecap="round"/>
        </g>
        <g class="browR">
          <path d="M216 160 Q238 152 258 162" fill="none" stroke="#0B1F2A" stroke-width="9" stroke-linecap="round"/>
        </g>
      </g>

      <g class="avatar-eyes">
        <g class="avatar-eye eyeL" transform="translate(166 192)">
          <g class="eye-open">
            <ellipse class="sclera" rx="24" ry="27" fill="#fff" stroke="#0B1F2A" stroke-width="7"/>
            <g class="pupil">
              <circle r="13" fill="#0B1F2A"/>
              <circle r="6" cx="-3" cy="-3" fill="#fff"/>
              <circle r="2.5" cx="5" cy="5" fill="#fff" opacity=".8"/>
            </g>
            <g clip-path="url(#eyeclip)">
              <g class="lid">
                <rect x="-30" y="-40" width="60" height="38" fill="#F0B084"/>
                <path d="M-30 -2 L30 -2" stroke="#0B1F2A" stroke-width="6"/>
              </g>
            </g>
            <ellipse rx="24" ry="27" fill="none" stroke="#0B1F2A" stroke-width="7"/>
          </g>
          <path class="eye-happy" d="M-22 6 Q0 -22 22 6" fill="none" stroke="#0B1F2A" stroke-width="9" stroke-linecap="round"/>
        </g>
        <g class="avatar-eye eyeR" transform="translate(234 194)">
          <g class="eye-open">
            <ellipse class="sclera" rx="24" ry="27" fill="#fff" stroke="#0B1F2A" stroke-width="7"/>
            <g class="pupil">
              <circle r="13" fill="#0B1F2A"/>
              <circle r="6" cx="-3" cy="-3" fill="#fff"/>
              <circle r="2.5" cx="5" cy="5" fill="#fff" opacity=".8"/>
            </g>
            <g clip-path="url(#eyeclip)">
              <g class="lid">
                <rect x="-30" y="-40" width="60" height="38" fill="#F0B084"/>
                <path d="M-30 -2 L30 -2" stroke="#0B1F2A" stroke-width="6"/>
              </g>
            </g>
            <ellipse rx="24" ry="27" fill="none" stroke="#0B1F2A" stroke-width="7"/>
          </g>
          <path class="eye-happy" d="M-22 6 Q0 -22 22 6" fill="none" stroke="#0B1F2A" stroke-width="9" stroke-linecap="round"/>
          <path class="eye-wink" d="M-20 4 Q0 -14 20 4" fill="none" stroke="#0B1F2A" stroke-width="9" stroke-linecap="round"/>
        </g>
      </g>

      <g class="avatar-mouth" transform="translate(200 244)">
        <g class="m m-smirk">
          <path d="M-30 -2 Q-4 18 32 -8" fill="none" stroke="#0B1F2A" stroke-width="8" stroke-linecap="round"/>
          <path d="M35 -11 L41 -17" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
        </g>
        <g class="m m-open">
          <path d="M-36 -8 Q0 -8 36 -8 Q34 34 0 36 Q-34 34 -36 -8 Z" fill="#6E1E2B" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
          <path d="M-30 -6 L30 -6 L28 8 L-28 8 Z" fill="#fff"/>
          <path d="M-18 30 Q0 14 18 30 Q0 38 -18 30Z" fill="#FF5A5F"/>
        </g>
        <g class="m m-shout">
          <path d="M-44 -10 Q0 -14 44 -10 Q48 50 0 54 Q-48 50 -44 -10 Z" fill="#6E1E2B" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
          <path d="M-38 -8 L38 -8 L36 8 L-36 8 Z" fill="#fff"/>
          <ellipse cx="0" cy="42" rx="22" ry="11" fill="#FF5A5F"/>
        </g>
        <g class="m m-o">
          <ellipse cx="0" cy="10" rx="17" ry="24" fill="#6E1E2B" stroke="#0B1F2A" stroke-width="7"/>
          <ellipse cx="0" cy="21" rx="8" ry="6" fill="#FF5A5F"/>
        </g>
        <g class="m m-flat">
          <path d="M-24 8 L24 8" stroke="#0B1F2A" stroke-width="8" stroke-linecap="round"/>
        </g>
        <g class="m m-grit">
          <rect x="-34" y="-4" width="68" height="26" rx="10" fill="#fff" stroke="#0B1F2A" stroke-width="7"/>
          <path d="M-34 9 L34 9 M-12 -4 L-12 22 M12 -4 L12 22" stroke="#0B1F2A" stroke-width="4"/>
        </g>
        <g class="m m-sad">
          <path d="M-26 20 Q0 -6 26 20" fill="none" stroke="#0B1F2A" stroke-width="8" stroke-linecap="round"/>
        </g>
        <g class="m m-wavy">
          <path d="M-30 8 Q-20 -4 -10 8 T10 8 T30 8" fill="none" stroke="#0B1F2A" stroke-width="8" stroke-linecap="round"/>
        </g>
      </g>

      <!-- Accessories -->
      <g class="avatar-accessory avatar-glasses-nerd">
        <circle cx="166" cy="192" r="35" fill="#fff" fill-opacity=".2" stroke="#0B1F2A" stroke-width="7"/>
        <circle cx="234" cy="194" r="35" fill="#fff" fill-opacity=".2" stroke="#0B1F2A" stroke-width="7"/>
        <path d="M200 192 L200 194" stroke="#0B1F2A" stroke-width="7"/>
        <path d="M131 190 L118 186 M269 192 L282 188" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
        <path d="M146 176 Q156 168 168 168" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>
      </g>

      <g class="avatar-accessory avatar-glasses-sun">
        <g transform="translate(0 -2)">
          <path d="M126 178 L274 178" stroke="#0B1F2A" stroke-width="9" stroke-linecap="round"/>
          <path d="M128 172 Q128 222 168 222 Q206 222 206 178 Z" fill="#0B1F2A" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
          <path d="M194 178 Q194 222 232 222 Q272 222 272 172 Z" fill="#0B1F2A" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
          <path d="M142 186 L158 186 M214 186 L230 186" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".75"/>
        </g>
      </g>

      <g class="avatar-accessory avatar-sweat">
        <g class="drip">
          <path d="M274 128 Q260 154 274 166 Q288 154 274 128 Z" fill="#7CD6FF" stroke="#0B1F2A" stroke-width="5" stroke-linejoin="round"/>
        </g>
      </g>

      <g class="avatar-accessory avatar-tear">
        <g class="drip">
          <path d="M146 238 Q134 260 146 270 Q158 260 146 238 Z" fill="#7CD6FF" stroke="#0B1F2A" stroke-width="5" stroke-linejoin="round"/>
        </g>
      </g>

      <g class="avatar-accessory avatar-crown">
        <g class="crown-in">
          <path d="M146 84 L146 40 L174 62 L200 24 L226 62 L254 40 L254 84 Z" fill="#FFD23F" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
          <circle cx="200" cy="54" r="7" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="4"/>
          <circle cx="163" cy="72" r="5" fill="#2F80ED" stroke="#0B1F2A" stroke-width="3"/>
          <circle cx="237" cy="72" r="5" fill="#27C281" stroke="#0B1F2A" stroke-width="3"/>
        </g>
      </g>

      <g class="avatar-accessory avatar-flames">
        <g transform="translate(0 14)">
          <path class="fl f1" d="M146 76 Q124 34 152 2 Q158 32 178 44 Q172 66 146 76Z" fill="#FFD23F" stroke="#0B1F2A" stroke-width="6" stroke-linejoin="round"/>
          <path class="fl f2" d="M184 60 Q162 12 200 -38 Q206 4 228 20 Q218 52 184 60Z" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="6" stroke-linejoin="round"/>
          <path class="fl f3" d="M230 66 Q220 26 250 -6 Q262 28 272 46 Q256 66 230 66Z" fill="#FFD23F" stroke="#0B1F2A" stroke-width="6" stroke-linejoin="round"/>
        </g>
      </g>
    </g>

    <!-- Arms -->
    <g class="avatar-arms">
      <g transform="translate(146 296)">
        <g class="arm armL avatar-arm-left">
          <path d="M0 0 L0 36" fill="none" stroke="#0B1F2A" stroke-width="38" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M0 0 L0 36" fill="none" stroke="#2F80ED" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/>
          <g transform="translate(0 36)">
            <g class="forearm">
              <path d="M0 0 L0 30" fill="none" stroke="#0B1F2A" stroke-width="36" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M0 0 L0 30" fill="none" stroke="#2F80ED" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
              <g transform="translate(0 36)">
                <g class="hand">
                  <circle r="17" fill="#F0B084" stroke="#0B1F2A" stroke-width="7"/>
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>
      <g transform="translate(254 296)">
        <g class="arm armR avatar-arm-right">
          <path d="M0 0 L0 36" fill="none" stroke="#0B1F2A" stroke-width="38" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M0 0 L0 36" fill="none" stroke="#2F80ED" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/>
          <g transform="translate(0 36)">
            <g class="forearm">
              <path d="M0 0 L0 30" fill="none" stroke="#0B1F2A" stroke-width="36" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M0 0 L0 30" fill="none" stroke="#2F80ED" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
              <g transform="translate(0 36)">
                <g class="hand">
                  <g class="thumb">
                    <rect x="-7" y="2" width="14" height="32" rx="7" fill="#F0B084" stroke="#0B1F2A" stroke-width="6"/>
                  </g>
                  <g class="fingers">
                    <rect x="-19" y="0" width="9" height="30" rx="4.5" fill="#F0B084" stroke="#0B1F2A" stroke-width="5"/>
                    <rect x="-8" y="0" width="9" height="38" rx="4.5" fill="#F0B084" stroke="#0B1F2A" stroke-width="5"/>
                    <rect x="3" y="0" width="9" height="36" rx="4.5" fill="#F0B084" stroke="#0B1F2A" stroke-width="5"/>
                    <rect x="13" y="0" width="8" height="28" rx="4.0" fill="#F0B084" stroke="#0B1F2A" stroke-width="5"/>
                  </g>
                  <circle r="17" fill="#F0B084" stroke="#0B1F2A" stroke-width="7"/>
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>

    <!-- More Accessories -->
    <g class="avatar-accessory avatar-trophy" transform="translate(200 334) scale(.84)">
      <g class="trophy-in">
        <path d="M-34 0 L34 0 Q34 52 0 56 Q-34 52 -34 0Z" fill="#FFD23F" stroke="#0B1F2A" stroke-width="8" stroke-linejoin="round"/>
        <path d="M-34 8 Q-58 8 -54 28 Q-50 42 -30 42 M34 8 Q58 8 54 28 Q50 42 30 42" fill="none" stroke="#0B1F2A" stroke-width="8" stroke-linecap="round"/>
        <rect x="-7" y="54" width="14" height="14" fill="#FFD23F" stroke="#0B1F2A" stroke-width="6"/>
        <rect x="-26" y="66" width="52" height="16" rx="5" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="6"/>
        <path d="M-16 8 Q-20 28 -8 40" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="5" stroke-linecap="round"/>
      </g>
    </g>

    <g class="avatar-accessory avatar-clock" transform="translate(200 352) scale(.78)">
      <g class="clock-in">
        <circle cx="-27" cy="-36" r="13" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="6"/>
        <circle cx="27" cy="-36" r="13" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="6"/>
        <circle r="38" fill="#fff" stroke="#0B1F2A" stroke-width="8"/>
        <path d="M0 0 L0 -25" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
        <path class="clock-hand" d="M0 0 L17 9" stroke="#FF5A5F" stroke-width="6" stroke-linecap="round"/>
        <circle r="5" fill="#0B1F2A"/>
      </g>
    </g>

    <g class="avatar-accessory avatar-bangs">
      <g transform="translate(70 96) rotate(-14)">
        <rect x="-8" y="-24" width="16" height="34" rx="8" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="6"/>
        <circle cy="24" r="9" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="6"/>
      </g>
      <g transform="translate(330 96) rotate(14)">
        <rect x="-8" y="-24" width="16" height="34" rx="8" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="6"/>
        <circle cy="24" r="9" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="6"/>
      </g>
    </g>
  </g>

  <!-- Stars FX -->
  <g class="avatar-fx avatar-fx-stars">
    <polygon class="st s1" points="52.0,146.0 59.1,162.9 76.0,170.0 59.1,177.1 52.0,194.0 44.9,177.1 28.0,170.0 44.9,162.9" fill="#FFD23F" stroke="#0B1F2A" stroke-width="5" stroke-linejoin="round"/>
    <polygon class="st s2" points="352.0,162.0 359.8,182.2 380.0,190.0 359.8,197.8 352.0,218.0 344.2,197.8 324.0,190.0 344.2,182.2" fill="#fff" stroke="#0B1F2A" stroke-width="5" stroke-linejoin="round"/>
    <polygon class="st s3" points="338.0,11.0 343.7,24.3 357.0,30.0 343.7,35.7 338.0,49.0 332.3,35.7 319.0,30.0 332.3,24.3" fill="#FFD23F" stroke="#0B1F2A" stroke-width="5" stroke-linejoin="round"/>
    <polygon class="st s4" points="64.0,17.0 68.9,29.1 81.0,34.0 68.9,38.9 64.0,51.0 59.1,38.9 47.0,34.0 59.1,29.1" fill="#fff" stroke="#0B1F2A" stroke-width="5" stroke-linejoin="round"/>
  </g>
</svg>`,
};

export const FOX = {
  svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-40 -56 480 556" class="avatar-svg avatar-fox" data-state="idle" role="img" aria-label="فوكس، مساعد يلا كلاس">
          <defs>
            <clipPath id="foxeyeclip">
              <ellipse rx="24" ry="27"/>
            </clipPath>
          </defs>

          <!-- Ground -->
          <ellipse class="avatar-fx-ground" cx="200" cy="478" rx="92" ry="12" fill="#0B1F2A" opacity=".3"/>

          <!-- FX Container -->
          <g class="avatar-fx-container">
            <g class="avatar-fx avatar-fx-halo">
              <g class="spin">
                <polygon class="halo-poly" points="200.0,40.0 231.2,91.1 279.6,55.8 288.9,115.0 347.1,100.9 333.0,159.1 392.2,168.4 356.9,216.8 408.0,248.0 356.9,279.2 392.2,327.6 333.0,336.9 347.1,395.1 288.9,381.0 279.6,440.2 231.2,404.9 200.0,456.0 168.8,404.9 120.4,440.2 111.1,381.0 52.9,395.1 67.0,336.9 7.8,327.6 43.1,279.2 -8.0,248.0 43.1,216.8 7.8,168.4 67.0,159.1 52.9,100.9 111.1,115.0 120.4,55.8 168.8,91.1" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
              </g>
            </g>
            <g class="avatar-fx avatar-fx-lines">
              <line x1="356" y1="240" x2="452" y2="240" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="348" y1="288" x2="457" y2="323" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="326" y1="332" x2="433" y2="409" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="292" y1="366" x2="348" y2="444" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="248" y1="388" x2="283" y2="497" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="200" y1="396" x2="200" y2="528" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="152" y1="388" x2="122" y2="480" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="108" y1="366" x2="41" y2="458" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="74" y1="332" x2="-33" y2="409" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="52" y1="288" x2="-40" y2="318" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="44" y1="240" x2="-70" y2="240" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="52" y1="192" x2="-74" y2="151" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="74" y1="148" x2="-4" y2="92" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="108" y1="114" x2="41" y2="22" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="152" y1="92" x2="111" y2="-34" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="200" y1="84" x2="200" y2="-12" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="248" y1="92" x2="283" y2="-17" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="292" y1="114" x2="369" y2="7" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="326" y1="148" x2="404" y2="92" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="348" y1="192" x2="457" y2="157" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
            </g>
          </g>

          <g class="avatar-rig">

            <g class="avatar-tail">
              <path d="M168 392 Q80 415 62 340 Q50 280 92 250" fill="none" stroke="#0B1F2A" stroke-width="54" stroke-linecap="round"/>
              <path d="M168 392 Q80 415 62 340 Q50 280 92 250" fill="none" stroke="#F2913D" stroke-width="40" stroke-linecap="round"/>
              <circle cx="92" cy="250" r="22" fill="#FFF4E4" stroke="#0B1F2A" stroke-width="7"/>
            </g>

            <!-- Body -->
            <g class="avatar-body">
              <g class="avatar-legs">
                <g class="leg legL">
                  <path d="M172 384 L170 440" stroke="#0B1F2A" stroke-width="42" stroke-linecap="round"/>
                  <path d="M172 384 L170 440" stroke="#0A8C80" stroke-width="28" stroke-linecap="round"/>
                  <path d="M146 446 Q146 428 172 428 Q196 428 198 448 Q198 466 176 466 L150 466 Q146 466 146 458 Z" fill="#fff" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
                  <path d="M149 457 L195 457" stroke="#FF5A5F" stroke-width="8" stroke-linecap="round"/>
                </g>
                <g class="leg legR">
                  <path d="M228 384 L230 440" stroke="#0B1F2A" stroke-width="42" stroke-linecap="round"/>
                  <path d="M228 384 L230 440" stroke="#0A8C80" stroke-width="28" stroke-linecap="round"/>
                  <path d="M254 446 Q254 428 228 428 Q204 428 202 448 Q202 466 224 466 L250 466 Q254 466 254 458 Z" fill="#fff" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
                  <path d="M251 457 L205 457" stroke="#FF5A5F" stroke-width="8" stroke-linecap="round"/>
                </g>
              </g>
              <g class="avatar-torso">
                <path d="M142 282 Q200 262 258 282 L268 388 Q200 402 132 388 Z" fill="#0FB5A6" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
                <path d="M158 362 Q200 374 242 362 L248 392 Q200 404 152 392 Z" fill="#0C9488" stroke="#0B1F2A" stroke-width="5" stroke-linejoin="round"/>
              </g>

              <!-- Scarf (الإيشارب — العنصر اللي بياخد لون --hair بدل الفرو) -->
              <g class="avatar-scarf">
                <g class="scarf-tail">
                  <path class="avatar-color-primary" d="M172 292 L228 292 L219 356 L200 340 L181 356 Z" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
                  <path class="avatar-color-secondary" d="M177 320 L223 320 L221 334 L179 334 Z" opacity=".45"/>
                </g>
                <path class="avatar-color-primary" d="M138 282 Q200 258 262 282 L267 312 Q200 334 133 312 Z" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
                <path class="avatar-color-secondary" d="M140 298 Q200 320 260 298 L267 312 Q200 334 133 312 Z" opacity=".45"/>
              </g>
            </g>

            <!-- Head -->
            <g class="avatar-head">
              <g class="avatar-hair">
                <polygon fill="#F2913D" points="200,70 212,102 232,82 238,114 256,100 252,134 244,150 200,154 156,150 148,134 144,100 162,114 168,82 188,102" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
                <polygon fill="#D96E23" opacity=".4" points="200,86 210,110 226,94 230,116 244,108 240,132 200,142 160,132 156,108 170,116 174,94 190,110"/>
              </g>

              <!-- Fox Ears -->
              <g class="fox-ear earL">
                <polygon points="146,158 100,38 196,130" fill="#F2913D" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
                <polygon points="150,138 118,58 182,122" fill="#FFF4E4" stroke="#0B1F2A" stroke-width="5" stroke-linejoin="round"/>
              </g>
              <g class="fox-ear earR">
                <polygon points="254,158 300,38 204,130" fill="#F2913D" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
                <polygon points="250,138 282,58 218,122" fill="#FFF4E4" stroke="#0B1F2A" stroke-width="5" stroke-linejoin="round"/>
              </g>

              <!-- Accessories -->
              <g class="avatar-accessory avatar-pencil" transform="rotate(-24 280 170)">
                <rect x="268" y="112" width="13" height="70" rx="3" fill="#FFD23F" stroke="#0B1F2A" stroke-width="5"/>
                <path d="M268 112 L274.5 94 L281 112 Z" fill="#F4D9B5" stroke="#0B1F2A" stroke-width="5" stroke-linejoin="round"/>
                <rect x="268" y="170" width="13" height="12" rx="2" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="5"/>
              </g>

              <!-- Face -->
              <ellipse cx="200" cy="198" rx="78" ry="72" fill="#F2913D" stroke="#0B1F2A" stroke-width="7"/>

              <!-- Muzzle + Ruff (الخانة والفروة) -->
              <path d="M130 236 Q200 214 270 226 L286 250 L266 246 L268 270 L248 254 L240 280 L222 260 L208 284 L192 260 L178 282 L166 256 L146 276 L142 252 L116 262 Z" fill="#FFF4E4" stroke="#0B1F2A" stroke-width="6" stroke-linejoin="round"/>

              <!-- Nose -->
              <path d="M186 214 Q200 206 214 214 Q216 226 200 232 Q184 226 186 214 Z" fill="#0B1F2A"/>

              <!-- Whiskers -->
              <g fill="#0B1F2A" opacity=".45">
                <circle cx="164" cy="240" r="2.5"/>
                <circle cx="156" cy="249" r="2.5"/>
                <circle cx="165" cy="258" r="2.5"/>
                <circle cx="236" cy="240" r="2.5"/>
                <circle cx="244" cy="249" r="2.5"/>
                <circle cx="235" cy="258" r="2.5"/>
              </g>

              <ellipse cx="146" cy="216" rx="12" ry="8" fill="#FF5A5F" opacity=".35"/>
              <ellipse cx="254" cy="216" rx="12" ry="8" fill="#FF5A5F" opacity=".35"/>

              <g class="avatar-brows">
                <g class="browL">
                  <path d="M142 160 Q162 146 186 158" fill="none" stroke="#0B1F2A" stroke-width="9" stroke-linecap="round"/>
                </g>
                <g class="browR">
                  <path d="M216 160 Q238 152 258 162" fill="none" stroke="#0B1F2A" stroke-width="9" stroke-linecap="round"/>
                </g>
              </g>

              <g class="avatar-eyes">
                <g class="avatar-eye eyeL" transform="translate(166 192)">
                  <g class="eye-open">
                    <ellipse class="sclera" rx="24" ry="27" fill="#fff" stroke="#0B1F2A" stroke-width="7"/>
                    <g class="pupil">
                      <circle r="13" fill="#0B1F2A"/>
                      <circle r="6" cx="-3" cy="-3" fill="#fff"/>
                      <circle r="2.5" cx="5" cy="5" fill="#fff" opacity=".8"/>
                    </g>
                    <g clip-path="url(#foxeyeclip)">
                      <g class="lid">
                        <rect x="-30" y="-40" width="60" height="38" fill="#F2913D"/>
                        <path d="M-30 -2 L30 -2" stroke="#0B1F2A" stroke-width="6"/>
                      </g>
                    </g>
                    <ellipse rx="24" ry="27" fill="none" stroke="#0B1F2A" stroke-width="7"/>
                  </g>
                  <path class="eye-happy" d="M-22 6 Q0 -22 22 6" fill="none" stroke="#0B1F2A" stroke-width="9" stroke-linecap="round"/>
                </g>
                <g class="avatar-eye eyeR" transform="translate(234 194)">
                  <g class="eye-open">
                    <ellipse class="sclera" rx="24" ry="27" fill="#fff" stroke="#0B1F2A" stroke-width="7"/>
                    <g class="pupil">
                      <circle r="13" fill="#0B1F2A"/>
                      <circle r="6" cx="-3" cy="-3" fill="#fff"/>
                      <circle r="2.5" cx="5" cy="5" fill="#fff" opacity=".8"/>
                    </g>
                    <g clip-path="url(#foxeyeclip)">
                      <g class="lid">
                        <rect x="-30" y="-40" width="60" height="38" fill="#F2913D"/>
                        <path d="M-30 -2 L30 -2" stroke="#0B1F2A" stroke-width="6"/>
                      </g>
                    </g>
                    <ellipse rx="24" ry="27" fill="none" stroke="#0B1F2A" stroke-width="7"/>
                  </g>
                  <path class="eye-happy" d="M-22 6 Q0 -22 22 6" fill="none" stroke="#0B1F2A" stroke-width="9" stroke-linecap="round"/>
                  <path class="eye-wink" d="M-20 4 Q0 -14 20 4" fill="none" stroke="#0B1F2A" stroke-width="9" stroke-linecap="round"/>
                </g>
              </g>

              <g class="avatar-mouth" transform="translate(200 244)">
                <g class="m m-smirk">
                  <path d="M-30 -2 Q-4 18 32 -8" fill="none" stroke="#0B1F2A" stroke-width="8" stroke-linecap="round"/>
                  <path d="M35 -11 L41 -17" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
                </g>
                <g class="m m-open">
                  <path d="M-36 -8 Q0 -8 36 -8 Q34 34 0 36 Q-34 34 -36 -8 Z" fill="#6E1E2B" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
                  <path d="M-30 -6 L30 -6 L28 8 L-28 8 Z" fill="#fff"/>
                  <path d="M-18 30 Q0 14 18 30 Q0 38 -18 30Z" fill="#FF5A5F"/>
                </g>
                <g class="m m-shout">
                  <path d="M-44 -10 Q0 -14 44 -10 Q48 50 0 54 Q-48 50 -44 -10 Z" fill="#6E1E2B" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
                  <path d="M-38 -8 L38 -8 L36 8 L-36 8 Z" fill="#fff"/>
                  <ellipse cx="0" cy="42" rx="22" ry="11" fill="#FF5A5F"/>
                </g>
                <g class="m m-o">
                  <ellipse cx="0" cy="10" rx="17" ry="24" fill="#6E1E2B" stroke="#0B1F2A" stroke-width="7"/>
                  <ellipse cx="0" cy="21" rx="8" ry="6" fill="#FF5A5F"/>
                </g>
                <g class="m m-flat">
                  <path d="M-24 8 L24 8" stroke="#0B1F2A" stroke-width="8" stroke-linecap="round"/>
                </g>
                <g class="m m-grit">
                  <rect x="-34" y="-4" width="68" height="26" rx="10" fill="#fff" stroke="#0B1F2A" stroke-width="7"/>
                  <path d="M-34 9 L34 9 M-12 -4 L-12 22 M12 -4 L12 22" stroke="#0B1F2A" stroke-width="4"/>
                </g>
                <g class="m m-sad">
                  <path d="M-26 20 Q0 -6 26 20" fill="none" stroke="#0B1F2A" stroke-width="8" stroke-linecap="round"/>
                </g>
                <g class="m m-wavy">
                  <path d="M-30 8 Q-20 -4 -10 8 T10 8 T30 8" fill="none" stroke="#0B1F2A" stroke-width="8" stroke-linecap="round"/>
                </g>
              </g>

              <!-- Accessories -->
              <g class="avatar-accessory avatar-glasses-nerd">
                <circle cx="166" cy="192" r="35" fill="#fff" fill-opacity=".2" stroke="#0B1F2A" stroke-width="7"/>
                <circle cx="234" cy="194" r="35" fill="#fff" fill-opacity=".2" stroke="#0B1F2A" stroke-width="7"/>
                <path d="M200 192 L200 194" stroke="#0B1F2A" stroke-width="7"/>
                <path d="M131 190 L118 186 M269 192 L282 188" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
                <path d="M146 176 Q156 168 168 168" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>
              </g>

              <g class="avatar-accessory avatar-glasses-sun">
                <g transform="translate(0 -2)">
                  <path d="M126 178 L274 178" stroke="#0B1F2A" stroke-width="9" stroke-linecap="round"/>
                  <path d="M128 172 Q128 222 168 222 Q206 222 206 178 Z" fill="#0B1F2A" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
                  <path d="M194 178 Q194 222 232 222 Q272 222 272 172 Z" fill="#0B1F2A" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
                  <path d="M142 186 L158 186 M214 186 L230 186" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".75"/>
                </g>
              </g>

              <g class="avatar-accessory avatar-sweat">
                <g class="drip">
                  <path d="M258 128 Q244 154 258 166 Q272 154 258 128 Z" fill="#7CD6FF" stroke="#0B1F2A" stroke-width="5" stroke-linejoin="round"/>
                </g>
              </g>

              <g class="avatar-accessory avatar-tear">
                <g class="drip">
                  <path d="M146 238 Q134 260 146 270 Q158 260 146 238 Z" fill="#7CD6FF" stroke="#0B1F2A" stroke-width="5" stroke-linejoin="round"/>
                </g>
              </g>

              <g class="avatar-accessory avatar-crown">
                <g class="crown-in">
                  <path d="M146 84 L146 40 L174 62 L200 24 L226 62 L254 40 L254 84 Z" fill="#FFD23F" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
                  <circle cx="200" cy="54" r="7" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="4"/>
                  <circle cx="163" cy="72" r="5" fill="#2F80ED" stroke="#0B1F2A" stroke-width="3"/>
                  <circle cx="237" cy="72" r="5" fill="#27C281" stroke="#0B1F2A" stroke-width="3"/>
                </g>
              </g>

              <g class="avatar-accessory avatar-flames">
                <g transform="translate(0 14)">
                  <path class="fl f1" d="M146 76 Q124 34 152 2 Q158 32 178 44 Q172 66 146 76Z" fill="#FFD23F" stroke="#0B1F2A" stroke-width="6" stroke-linejoin="round"/>
                  <path class="fl f2" d="M184 60 Q162 12 200 -38 Q206 4 228 20 Q218 52 184 60Z" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="6" stroke-linejoin="round"/>
                  <path class="fl f3" d="M230 66 Q220 26 250 -6 Q262 28 272 46 Q256 66 230 66Z" fill="#FFD23F" stroke="#0B1F2A" stroke-width="6" stroke-linejoin="round"/>
                </g>
              </g>
            </g>

            <!-- Arms -->
            <g class="avatar-arms">
              <g transform="translate(146 296)">
                <g class="arm armL avatar-arm-left">
                  <path d="M0 0 L0 36" fill="none" stroke="#0B1F2A" stroke-width="38" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M0 0 L0 36" fill="none" stroke="#0FB5A6" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/>
                  <g transform="translate(0 36)">
                    <g class="forearm">
                      <path d="M0 0 L0 30" fill="none" stroke="#0B1F2A" stroke-width="36" stroke-linecap="round" stroke-linejoin="round"/>
                      <path d="M0 0 L0 30" fill="none" stroke="#0FB5A6" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
                      <g transform="translate(0 36)">
                        <g class="hand">
                          <circle r="17" fill="#FFF4E4" stroke="#0B1F2A" stroke-width="7"/>
                        </g>
                      </g>
                    </g>
                  </g>
                </g>
              </g>
              <g transform="translate(254 296)">
                <g class="arm armR avatar-arm-right">
                  <path d="M0 0 L0 36" fill="none" stroke="#0B1F2A" stroke-width="38" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M0 0 L0 36" fill="none" stroke="#0FB5A6" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/>
                  <g transform="translate(0 36)">
                    <g class="forearm">
                      <path d="M0 0 L0 30" fill="none" stroke="#0B1F2A" stroke-width="36" stroke-linecap="round" stroke-linejoin="round"/>
                      <path d="M0 0 L0 30" fill="none" stroke="#0FB5A6" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
                      <g transform="translate(0 36)">
                        <g class="hand">
                          <g class="thumb">
                            <rect x="-7" y="2" width="14" height="32" rx="7" fill="#FFF4E4" stroke="#0B1F2A" stroke-width="6"/>
                          </g>
                          <g class="fingers">
                            <rect x="-19" y="0" width="9" height="30" rx="4.5" fill="#FFF4E4" stroke="#0B1F2A" stroke-width="5"/>
                            <rect x="-8" y="0" width="9" height="38" rx="4.5" fill="#FFF4E4" stroke="#0B1F2A" stroke-width="5"/>
                            <rect x="3" y="0" width="9" height="36" rx="4.5" fill="#FFF4E4" stroke="#0B1F2A" stroke-width="5"/>
                            <rect x="13" y="0" width="8" height="28" rx="4.0" fill="#FFF4E4" stroke="#0B1F2A" stroke-width="5"/>
                          </g>
                          <circle r="17" fill="#FFF4E4" stroke="#0B1F2A" stroke-width="7"/>
                        </g>
                      </g>
                    </g>
                  </g>
                </g>
              </g>
            </g>

            <!-- More Accessories -->
            <g class="avatar-accessory avatar-trophy" transform="translate(200 334) scale(.84)">
              <g class="trophy-in">
                <path d="M-34 0 L34 0 Q34 52 0 56 Q-34 52 -34 0Z" fill="#FFD23F" stroke="#0B1F2A" stroke-width="8" stroke-linejoin="round"/>
                <path d="M-34 8 Q-58 8 -54 28 Q-50 42 -30 42 M34 8 Q58 8 54 28 Q50 42 30 42" fill="none" stroke="#0B1F2A" stroke-width="8" stroke-linecap="round"/>
                <rect x="-7" y="54" width="14" height="14" fill="#FFD23F" stroke="#0B1F2A" stroke-width="6"/>
                <rect x="-26" y="66" width="52" height="16" rx="5" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="6"/>
                <path d="M-16 8 Q-20 28 -8 40" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="5" stroke-linecap="round"/>
              </g>
            </g>

            <g class="avatar-accessory avatar-clock" transform="translate(200 352) scale(.78)">
              <g class="clock-in">
                <circle cx="-27" cy="-36" r="13" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="6"/>
                <circle cx="27" cy="-36" r="13" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="6"/>
                <circle r="38" fill="#fff" stroke="#0B1F2A" stroke-width="8"/>
                <path d="M0 0 L0 -25" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
                <path class="clock-hand" d="M0 0 L17 9" stroke="#FF5A5F" stroke-width="6" stroke-linecap="round"/>
                <circle r="5" fill="#0B1F2A"/>
              </g>
            </g>

            <g class="avatar-accessory avatar-bangs">
              <g transform="translate(150 110) rotate(-14)">
                <rect x="-8" y="-24" width="16" height="34" rx="8" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="6"/>
                <circle cy="24" r="9" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="6"/>
              </g>
              <g transform="translate(250 110) rotate(14)">
                <rect x="-8" y="-24" width="16" height="34" rx="8" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="6"/>
                <circle cy="24" r="9" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="6"/>
              </g>
            </g>
          </g>

          <!-- Stars FX -->
          <g class="avatar-fx avatar-fx-stars">
            <polygon class="st s1" points="52.0,146.0 59.1,162.9 76.0,170.0 59.1,177.1 52.0,194.0 44.9,177.1 28.0,170.0 44.9,162.9" fill="#FFD23F" stroke="#0B1F2A" stroke-width="5" stroke-linejoin="round"/>
            <polygon class="st s2" points="352.0,162.0 359.8,182.2 380.0,190.0 359.8,197.8 352.0,218.0 344.2,197.8 324.0,190.0 344.2,182.2" fill="#fff" stroke="#0B1F2A" stroke-width="5" stroke-linejoin="round"/>
            <polygon class="st s3" points="338.0,11.0 343.7,24.3 357.0,30.0 343.7,35.7 338.0,49.0 332.3,35.7 319.0,30.0 332.3,24.3" fill="#FFD23F" stroke="#0B1F2A" stroke-width="5" stroke-linejoin="round"/>
            <polygon class="st s4" points="64.0,17.0 68.9,29.1 81.0,34.0 68.9,38.9 64.0,51.0 59.1,38.9 47.0,34.0 59.1,29.1" fill="#fff" stroke="#0B1F2A" stroke-width="5" stroke-linejoin="round"/>
          </g>
        </svg>`,
};

export const LION = {
  svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-40 -56 480 556" class="avatar-svg avatar-lion" data-state="idle" role="img" aria-label="أسد، مساعد يلا كلاس">
          <defs>
            <clipPath id="eyeclip-lion">
              <ellipse rx="24" ry="27"/>
            </clipPath>
          </defs>
          
          <!-- Ground -->
          <ellipse class="avatar-fx-ground" cx="200" cy="478" rx="92" ry="12" fill="#0B1F2A" opacity=".3"/>
          
          <!-- FX Container -->
          <g class="avatar-fx-container">
            <g class="avatar-fx avatar-fx-halo">
              <g class="spin">
                <polygon class="halo-poly" points="200.0,40.0 231.2,91.1 279.6,55.8 288.9,115.0 347.1,100.9 333.0,159.1 392.2,168.4 356.9,216.8 408.0,248.0 356.9,279.2 392.2,327.6 333.0,336.9 347.1,395.1 288.9,381.0 279.6,440.2 231.2,404.9 200.0,456.0 168.8,404.9 120.4,440.2 111.1,381.0 52.9,395.1 67.0,336.9 7.8,327.6 43.1,279.2 -8.0,248.0 43.1,216.8 7.8,168.4 67.0,159.1 52.9,100.9 111.1,115.0 120.4,55.8 168.8,91.1" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
              </g>
            </g>
            <g class="avatar-fx avatar-fx-lines">
              <line x1="356" y1="240" x2="452" y2="240" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="348" y1="288" x2="457" y2="323" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="326" y1="332" x2="433" y2="409" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="292" y1="366" x2="348" y2="444" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="248" y1="388" x2="283" y2="497" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="200" y1="396" x2="200" y2="528" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="152" y1="388" x2="122" y2="480" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="108" y1="366" x2="41" y2="458" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="74" y1="332" x2="-33" y2="409" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="52" y1="288" x2="-40" y2="318" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="44" y1="240" x2="-70" y2="240" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="52" y1="192" x2="-74" y2="151" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="74" y1="148" x2="-4" y2="92" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="108" y1="114" x2="41" y2="22" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="152" y1="92" x2="111" y2="-34" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="200" y1="84" x2="200" y2="-12" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="248" y1="92" x2="283" y2="-17" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="292" y1="114" x2="369" y2="7" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="326" y1="148" x2="404" y2="92" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="348" y1="192" x2="457" y2="157" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
            </g>
          </g>

          <!-- Rig (Base Body) -->
          <g class="avatar-rig">
            
            <!-- Body -->
            <g class="avatar-body">
              <g class="avatar-legs">
                <g class="leg legL">
                  <path d="M172 384 L170 440" stroke="#0B1F2A" stroke-width="42" stroke-linecap="round"/>
                  <path d="M172 384 L170 440" stroke="#F6C56A" stroke-width="28" stroke-linecap="round"/>
                  <path d="M146 446 Q146 428 172 428 Q196 428 198 448 Q198 466 176 466 L150 466 Q146 466 146 458 Z" fill="#fff" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
                  <path d="M149 457 L195 457" stroke="#FF5A5F" stroke-width="8" stroke-linecap="round"/>
                </g>
                <g class="leg legR">
                  <path d="M228 384 L230 440" stroke="#0B1F2A" stroke-width="42" stroke-linecap="round"/>
                  <path d="M228 384 L230 440" stroke="#F6C56A" stroke-width="28" stroke-linecap="round"/>
                  <path d="M254 446 Q254 428 228 428 Q204 428 202 448 Q202 466 224 466 L250 466 Q254 466 254 458 Z" fill="#fff" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
                  <path d="M251 457 L205 457" stroke="#FF5A5F" stroke-width="8" stroke-linecap="round"/>
                </g>
              </g>
              <g class="avatar-torso">
                <path d="M142 282 Q200 262 258 282 L268 388 Q200 402 132 388 Z" fill="#F6C56A" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
                <path d="M158 362 Q200 374 242 362 L248 392 Q200 404 152 392 Z" fill="#E8A13C" stroke="#0B1F2A" stroke-width="5" stroke-linejoin="round"/>
                <polygon points="200.0,310.0 204.2,319.8 214.1,315.9 210.2,325.8 220.0,330.0 210.2,334.2 214.1,344.1 204.2,340.2 200.0,350.0 195.8,340.2 185.9,344.1 189.8,334.2 180.0,330.0 189.8,325.8 185.9,315.9 195.8,319.8" fill="#FFD23F" stroke="#0B1F2A" stroke-width="4" stroke-linejoin="round"/>
                <path d="M186 290 L184 320 M214 290 L216 320" stroke="#FBE0A8" stroke-width="4" stroke-linecap="round"/>
                <!-- Themed bandana: fill follows the hair / hair-d CSS variables, exactly like Shousha's head -->
                <g class="avatar-bandana">
                  <path class="avatar-color-secondary" d="M246 296 L272 320 L258 330 L242 306 Z" fill="#D63F44" stroke="#0B1F2A" stroke-width="6" stroke-linejoin="round"/>
                  <path class="avatar-color-secondary" d="M240 284 L260 294 L248 310 L234 300 Z" fill="#D63F44" stroke="#0B1F2A" stroke-width="6" stroke-linejoin="round"/>
                  <path class="avatar-color-primary" d="M148 272 Q200 296 252 272 L246 298 Q200 322 154 298 Z" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="6" stroke-linejoin="round"/>
                </g>
              </g>
            </g>

            <!-- Head -->
            <g class="avatar-head">
              <!-- Mane: themed exactly like Shousha's head hair, so the sway / glow / squish states keep working -->
              <g class="avatar-hair">
                <polygon class="avatar-mane avatar-color-primary" fill="#FF5A5F" points="200.0,49.6 210.8,102.5 235.5,49.5 231.6,107.9 266.9,65.5 251.7,116.1 287.5,93.1 268.7,129.5 303.8,119.2 280.9,147.2 312.3,147.1 286.7,167.5 317.9,174.2 293.8,188.0 309.3,200.8 287.5,208.7 310.7,228.3 283.7,230.2 296.7,252.2 268.2,246.1 282.3,277.2 250.6,258.4 256.8,291.9 232.1,269.3 226.4,291.1 210.8,273.3 200.0,296.7 188.7,277.4 173.4,291.6 167.3,270.9 144.9,288.9 148.3,260.0 122.4,272.2 133.3,244.8 110.2,247.5 120.3,228.2 88.5,228.6 111.3,209.0 87.6,201.1 107.7,188.0 81.7,174.2 112.1,167.2 76.6,143.0 117.6,146.5 93.4,117.3 130.9,129.2 107.4,87.6 146.5,113.6 131.6,62.8 167.9,106.7 163.2,44.5 189.2,102.7" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
                <polygon class="avatar-mane avatar-color-secondary" fill="#D63F44" opacity=".5" points="217.4,89.5 230.7,118.5 261.1,108.9 259.5,140.7 290.9,146.3 274.7,173.8 299.9,193.4 272.7,210.1 285.9,239.2 254.1,241.4 252.3,273.2 223.1,260.4 206.7,287.8 186.8,262.8 159.6,279.5 153.5,248.1 121.7,250.2 130.9,219.7 101.8,206.7 124.1,183.9 104.3,158.9 134.7,149.1 128.8,117.8 160.2,123.2 169.6,92.7 194.9,112.2"/>
                <g class="ear earL">
                  <circle cx="142" cy="136" r="22" fill="#F6C56A" stroke="#0B1F2A" stroke-width="6"/>
                  <circle cx="142" cy="136" r="11" fill="#E8A13C"/>
                </g>
                <g class="ear earR">
                  <circle cx="258" cy="136" r="22" fill="#F6C56A" stroke="#0B1F2A" stroke-width="6"/>
                  <circle cx="258" cy="136" r="11" fill="#E8A13C"/>
                </g>
              </g>
                            
              <!-- Accessories -->
              <g class="avatar-accessory avatar-pencil" transform="rotate(-24 280 170)">
                <rect x="268" y="112" width="13" height="70" rx="3" fill="#FFD23F" stroke="#0B1F2A" stroke-width="5"/>
                <path d="M268 112 L274.5 94 L281 112 Z" fill="#F4D9B5" stroke="#0B1F2A" stroke-width="5" stroke-linejoin="round"/>
                <rect x="268" y="170" width="13" height="12" rx="2" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="5"/>
              </g>

              <!-- Face -->
              <ellipse cx="200" cy="198" rx="78" ry="72" fill="#F6C56A" stroke="#0B1F2A" stroke-width="7"/>
              <!-- Muzzle -->
              <ellipse cx="200" cy="242" rx="44" ry="32" fill="#FBE3B5" stroke="#0B1F2A" stroke-width="5"/>
              <path d="M190 218 L210 218 L200 234 Z" fill="#8A5A2B" stroke="#0B1F2A" stroke-width="4" stroke-linejoin="round"/>
              <path d="M200 234 L200 242" stroke="#0B1F2A" stroke-width="4" stroke-linecap="round"/>
              <circle cx="172" cy="238" r="2.4" fill="#C98A3E"/>
              <circle cx="166" cy="246" r="2.4" fill="#C98A3E"/>
              <circle cx="176" cy="252" r="2.4" fill="#C98A3E"/>
              <circle cx="228" cy="238" r="2.4" fill="#C98A3E"/>
              <circle cx="234" cy="246" r="2.4" fill="#C98A3E"/>
              <circle cx="224" cy="252" r="2.4" fill="#C98A3E"/>
              <ellipse cx="148" cy="228" rx="14" ry="9" fill="#FF5A5F" opacity=".35"/>
              <ellipse cx="252" cy="228" rx="14" ry="9" fill="#FF5A5F" opacity=".35"/>
              <path class="avatar-color-primary fringe" fill="#FF5A5F" d="M172 146 L178 118 L190 138 L200 108 L212 138 L224 116 L230 146 Q200 128 172 146 Z" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
              
              <g class="avatar-brows">
                <g class="browL">
                  <path d="M142 160 Q162 146 186 158" fill="none" stroke="#0B1F2A" stroke-width="9" stroke-linecap="round"/>
                </g>
                <g class="browR">
                  <path d="M216 160 Q238 152 258 162" fill="none" stroke="#0B1F2A" stroke-width="9" stroke-linecap="round"/>
                </g>
              </g>

              <g class="avatar-eyes">
                <g class="avatar-eye eyeL" transform="translate(166 192)">
                  <g class="eye-open">
                    <ellipse class="sclera" rx="24" ry="27" fill="#fff" stroke="#0B1F2A" stroke-width="7"/>
                    <g class="pupil">
                      <circle r="13" fill="#0B1F2A"/>
                      <circle r="6" cx="-3" cy="-3" fill="#fff"/>
                      <circle r="2.5" cx="5" cy="5" fill="#fff" opacity=".8"/>
                    </g>
                    <g clip-path="url(#eyeclip-lion)">
                      <g class="lid">
                        <rect x="-30" y="-40" width="60" height="38" fill="#F6C56A"/>
                        <path d="M-30 -2 L30 -2" stroke="#0B1F2A" stroke-width="6"/>
                      </g>
                    </g>
                    <ellipse rx="24" ry="27" fill="none" stroke="#0B1F2A" stroke-width="7"/>
                  </g>
                  <path class="eye-happy" d="M-22 6 Q0 -22 22 6" fill="none" stroke="#0B1F2A" stroke-width="9" stroke-linecap="round"/>
                </g>
                <g class="avatar-eye eyeR" transform="translate(234 194)">
                  <g class="eye-open">
                    <ellipse class="sclera" rx="24" ry="27" fill="#fff" stroke="#0B1F2A" stroke-width="7"/>
                    <g class="pupil">
                      <circle r="13" fill="#0B1F2A"/>
                      <circle r="6" cx="-3" cy="-3" fill="#fff"/>
                      <circle r="2.5" cx="5" cy="5" fill="#fff" opacity=".8"/>
                    </g>
                    <g clip-path="url(#eyeclip-lion)">
                      <g class="lid">
                        <rect x="-30" y="-40" width="60" height="38" fill="#F6C56A"/>
                        <path d="M-30 -2 L30 -2" stroke="#0B1F2A" stroke-width="6"/>
                      </g>
                    </g>
                    <ellipse rx="24" ry="27" fill="none" stroke="#0B1F2A" stroke-width="7"/>
                  </g>
                  <path class="eye-happy" d="M-22 6 Q0 -22 22 6" fill="none" stroke="#0B1F2A" stroke-width="9" stroke-linecap="round"/>
                  <path class="eye-wink" d="M-20 4 Q0 -14 20 4" fill="none" stroke="#0B1F2A" stroke-width="9" stroke-linecap="round"/>
                </g>
              </g>

              <g class="avatar-mouth" transform="translate(200 244)">
                <g class="m m-smirk">
                  <path d="M-30 -2 Q-4 18 32 -8" fill="none" stroke="#0B1F2A" stroke-width="8" stroke-linecap="round"/>
                  <path d="M35 -11 L41 -17" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
                </g>
                <g class="m m-open">
                  <path d="M-36 -8 Q0 -8 36 -8 Q34 34 0 36 Q-34 34 -36 -8 Z" fill="#6E1E2B" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
                  <path d="M-30 -6 L30 -6 L28 8 L-28 8 Z" fill="#fff"/>
                  <path d="M-18 30 Q0 14 18 30 Q0 38 -18 30Z" fill="#FF5A5F"/>
                </g>
                <g class="m m-shout">
                  <path d="M-44 -10 Q0 -14 44 -10 Q48 50 0 54 Q-48 50 -44 -10 Z" fill="#6E1E2B" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
                  <path d="M-38 -8 L38 -8 L36 8 L-36 8 Z" fill="#fff"/>
                  <ellipse cx="0" cy="42" rx="22" ry="11" fill="#FF5A5F"/>
                </g>
                <g class="m m-o">
                  <ellipse cx="0" cy="10" rx="17" ry="24" fill="#6E1E2B" stroke="#0B1F2A" stroke-width="7"/>
                  <ellipse cx="0" cy="21" rx="8" ry="6" fill="#FF5A5F"/>
                </g>
                <g class="m m-flat">
                  <path d="M-24 8 L24 8" stroke="#0B1F2A" stroke-width="8" stroke-linecap="round"/>
                </g>
                <g class="m m-grit">
                  <rect x="-34" y="-4" width="68" height="26" rx="10" fill="#fff" stroke="#0B1F2A" stroke-width="7"/>
                  <path d="M-34 9 L34 9 M-12 -4 L-12 22 M12 -4 L12 22" stroke="#0B1F2A" stroke-width="4"/>
                </g>
                <g class="m m-sad">
                  <path d="M-26 20 Q0 -6 26 20" fill="none" stroke="#0B1F2A" stroke-width="8" stroke-linecap="round"/>
                </g>
                <g class="m m-wavy">
                  <path d="M-30 8 Q-20 -4 -10 8 T10 8 T30 8" fill="none" stroke="#0B1F2A" stroke-width="8" stroke-linecap="round"/>
                </g>
              </g>

              <!-- Accessories -->
              <g class="avatar-accessory avatar-glasses-nerd">
                <circle cx="166" cy="192" r="35" fill="#fff" fill-opacity=".2" stroke="#0B1F2A" stroke-width="7"/>
                <circle cx="234" cy="194" r="35" fill="#fff" fill-opacity=".2" stroke="#0B1F2A" stroke-width="7"/>
                <path d="M200 192 L200 194" stroke="#0B1F2A" stroke-width="7"/>
                <path d="M131 190 L118 186 M269 192 L282 188" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
                <path d="M146 176 Q156 168 168 168" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>
              </g>

              <g class="avatar-accessory avatar-glasses-sun">
                <g transform="translate(0 -2)">
                  <path d="M126 178 L274 178" stroke="#0B1F2A" stroke-width="9" stroke-linecap="round"/>
                  <path d="M128 172 Q128 222 168 222 Q206 222 206 178 Z" fill="#0B1F2A" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
                  <path d="M194 178 Q194 222 232 222 Q272 222 272 172 Z" fill="#0B1F2A" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
                  <path d="M142 186 L158 186 M214 186 L230 186" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".75"/>
                </g>
              </g>

              <g class="avatar-accessory avatar-sweat">
                <g class="drip">
                  <path d="M274 128 Q260 154 274 166 Q288 154 274 128 Z" fill="#7CD6FF" stroke="#0B1F2A" stroke-width="5" stroke-linejoin="round"/>
                </g>
              </g>

              <g class="avatar-accessory avatar-tear">
                <g class="drip">
                  <path d="M146 238 Q134 260 146 270 Q158 260 146 238 Z" fill="#7CD6FF" stroke="#0B1F2A" stroke-width="5" stroke-linejoin="round"/>
                </g>
              </g>

              <g class="avatar-accessory avatar-crown">
                <g class="crown-in">
                  <path d="M146 84 L146 40 L174 62 L200 24 L226 62 L254 40 L254 84 Z" fill="#FFD23F" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
                  <circle cx="200" cy="54" r="7" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="4"/>
                  <circle cx="163" cy="72" r="5" fill="#2F80ED" stroke="#0B1F2A" stroke-width="3"/>
                  <circle cx="237" cy="72" r="5" fill="#27C281" stroke="#0B1F2A" stroke-width="3"/>
                </g>
              </g>

              <g class="avatar-accessory avatar-flames">
                <g transform="translate(0 14)">
                  <path class="fl f1" d="M146 76 Q124 34 152 2 Q158 32 178 44 Q172 66 146 76Z" fill="#FFD23F" stroke="#0B1F2A" stroke-width="6" stroke-linejoin="round"/>
                  <path class="fl f2" d="M184 60 Q162 12 200 -38 Q206 4 228 20 Q218 52 184 60Z" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="6" stroke-linejoin="round"/>
                  <path class="fl f3" d="M230 66 Q220 26 250 -6 Q262 28 272 46 Q256 66 230 66Z" fill="#FFD23F" stroke="#0B1F2A" stroke-width="6" stroke-linejoin="round"/>
                </g>
              </g>
            </g>

            <!-- Arms -->
            <g class="avatar-arms">
              <g transform="translate(146 296)">
                <g class="arm armL avatar-arm-left">
                  <path d="M0 0 L0 36" fill="none" stroke="#0B1F2A" stroke-width="38" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M0 0 L0 36" fill="none" stroke="#F6C56A" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/>
                  <g transform="translate(0 36)">
                    <g class="forearm">
                      <path d="M0 0 L0 30" fill="none" stroke="#0B1F2A" stroke-width="36" stroke-linecap="round" stroke-linejoin="round"/>
                      <path d="M0 0 L0 30" fill="none" stroke="#F6C56A" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
                      <g transform="translate(0 36)">
                        <g class="hand">
                          <circle r="17" fill="#F6C56A" stroke="#0B1F2A" stroke-width="7"/>
                        </g>
                      </g>
                    </g>
                  </g>
                </g>
              </g>
              <g transform="translate(254 296)">
                <g class="arm armR avatar-arm-right">
                  <path d="M0 0 L0 36" fill="none" stroke="#0B1F2A" stroke-width="38" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M0 0 L0 36" fill="none" stroke="#F6C56A" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/>
                  <g transform="translate(0 36)">
                    <g class="forearm">
                      <path d="M0 0 L0 30" fill="none" stroke="#0B1F2A" stroke-width="36" stroke-linecap="round" stroke-linejoin="round"/>
                      <path d="M0 0 L0 30" fill="none" stroke="#F6C56A" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
                      <g transform="translate(0 36)">
                        <g class="hand">
                          <g class="thumb">
                            <rect x="-7" y="2" width="14" height="32" rx="7" fill="#F6C56A" stroke="#0B1F2A" stroke-width="6"/>
                          </g>
                          <g class="fingers">
                            <rect x="-19" y="0" width="9" height="30" rx="4.5" fill="#F6C56A" stroke="#0B1F2A" stroke-width="5"/>
                            <rect x="-8" y="0" width="9" height="38" rx="4.5" fill="#F6C56A" stroke="#0B1F2A" stroke-width="5"/>
                            <rect x="3" y="0" width="9" height="36" rx="4.5" fill="#F6C56A" stroke="#0B1F2A" stroke-width="5"/>
                            <rect x="13" y="0" width="8" height="28" rx="4.0" fill="#F6C56A" stroke="#0B1F2A" stroke-width="5"/>
                          </g>
                          <circle r="17" fill="#F6C56A" stroke="#0B1F2A" stroke-width="7"/>
                        </g>
                      </g>
                    </g>
                  </g>
                </g>
              </g>
            </g>

            <!-- More Accessories -->
            <g class="avatar-accessory avatar-trophy" transform="translate(200 334) scale(.84)">
              <g class="trophy-in">
                <path d="M-34 0 L34 0 Q34 52 0 56 Q-34 52 -34 0Z" fill="#FFD23F" stroke="#0B1F2A" stroke-width="8" stroke-linejoin="round"/>
                <path d="M-34 8 Q-58 8 -54 28 Q-50 42 -30 42 M34 8 Q58 8 54 28 Q50 42 30 42" fill="none" stroke="#0B1F2A" stroke-width="8" stroke-linecap="round"/>
                <rect x="-7" y="54" width="14" height="14" fill="#FFD23F" stroke="#0B1F2A" stroke-width="6"/>
                <rect x="-26" y="66" width="52" height="16" rx="5" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="6"/>
                <path d="M-16 8 Q-20 28 -8 40" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="5" stroke-linecap="round"/>
              </g>
            </g>

            <g class="avatar-accessory avatar-clock" transform="translate(200 352) scale(.78)">
              <g class="clock-in">
                <circle cx="-27" cy="-36" r="13" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="6"/>
                <circle cx="27" cy="-36" r="13" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="6"/>
                <circle r="38" fill="#fff" stroke="#0B1F2A" stroke-width="8"/>
                <path d="M0 0 L0 -25" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
                <path class="clock-hand" d="M0 0 L17 9" stroke="#FF5A5F" stroke-width="6" stroke-linecap="round"/>
                <circle r="5" fill="#0B1F2A"/>
              </g>
            </g>

            <g class="avatar-accessory avatar-bangs">
              <g transform="translate(70 96) rotate(-14)">
                <rect x="-8" y="-24" width="16" height="34" rx="8" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="6"/>
                <circle cy="24" r="9" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="6"/>
              </g>
              <g transform="translate(330 96) rotate(14)">
                <rect x="-8" y="-24" width="16" height="34" rx="8" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="6"/>
                <circle cy="24" r="9" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="6"/>
              </g>
            </g>
          </g>

          <!-- Stars FX -->
          <g class="avatar-fx avatar-fx-stars">
            <polygon class="st s1" points="52.0,146.0 59.1,162.9 76.0,170.0 59.1,177.1 52.0,194.0 44.9,177.1 28.0,170.0 44.9,162.9" fill="#FFD23F" stroke="#0B1F2A" stroke-width="5" stroke-linejoin="round"/>
            <polygon class="st s2" points="352.0,162.0 359.8,182.2 380.0,190.0 359.8,197.8 352.0,218.0 344.2,197.8 324.0,190.0 344.2,182.2" fill="#fff" stroke="#0B1F2A" stroke-width="5" stroke-linejoin="round"/>
            <polygon class="st s3" points="338.0,11.0 343.7,24.3 357.0,30.0 343.7,35.7 338.0,49.0 332.3,35.7 319.0,30.0 332.3,24.3" fill="#FFD23F" stroke="#0B1F2A" stroke-width="5" stroke-linejoin="round"/>
            <polygon class="st s4" points="64.0,17.0 68.9,29.1 81.0,34.0 68.9,38.9 64.0,51.0 59.1,38.9 47.0,34.0 59.1,29.1" fill="#fff" stroke="#0B1F2A" stroke-width="5" stroke-linejoin="round"/>
          </g>
        </svg>`,
};

export const CAT = {
  svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-40 -56 480 556" class="avatar-svg avatar-cat" data-state="idle" role="img" aria-label="مشمش، قط يلا كلاس">
          <defs>
            <clipPath id="cat-eyeclip">
              <ellipse rx="24" ry="27"/>
            </clipPath>
          </defs>

          <!-- Ground -->
          <ellipse class="avatar-fx-ground" cx="200" cy="478" rx="92" ry="12" fill="#0B1F2A" opacity=".3"/>

          <!-- FX Container -->
          <g class="avatar-fx-container">
            <g class="avatar-fx avatar-fx-halo">
              <g class="spin">
                <polygon class="halo-poly" points="200.0,40.0 231.2,91.1 279.6,55.8 288.9,115.0 347.1,100.9 333.0,159.1 392.2,168.4 356.9,216.8 408.0,248.0 356.9,279.2 392.2,327.6 333.0,336.9 347.1,395.1 288.9,381.0 279.6,440.2 231.2,404.9 200.0,456.0 168.8,404.9 120.4,440.2 111.1,381.0 52.9,395.1 67.0,336.9 7.8,327.6 43.1,279.2 -8.0,248.0 43.1,216.8 7.8,168.4 67.0,159.1 52.9,100.9 111.1,115.0 120.4,55.8 168.8,91.1" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
              </g>
            </g>
            <g class="avatar-fx avatar-fx-lines">
              <line x1="356" y1="240" x2="452" y2="240" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="348" y1="288" x2="457" y2="323" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="326" y1="332" x2="433" y2="409" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="292" y1="366" x2="348" y2="444" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="248" y1="388" x2="283" y2="497" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="200" y1="396" x2="200" y2="528" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="152" y1="388" x2="122" y2="480" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="108" y1="366" x2="41" y2="458" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="74" y1="332" x2="-33" y2="409" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="52" y1="288" x2="-40" y2="318" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="44" y1="240" x2="-70" y2="240" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="52" y1="192" x2="-74" y2="151" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="74" y1="148" x2="-4" y2="92" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="108" y1="114" x2="41" y2="22" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="152" y1="92" x2="111" y2="-34" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="200" y1="84" x2="200" y2="-12" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="248" y1="92" x2="283" y2="-17" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="292" y1="114" x2="369" y2="7" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="326" y1="148" x2="404" y2="92" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
              <line x1="348" y1="192" x2="457" y2="157" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
            </g>
          </g>

          <!-- Rig (Base Body) -->
          <g class="avatar-rig">

            <!-- Body -->
            <g class="avatar-body">
              <!-- Tail -->
              <g class="avatar-tail">
                <path d="M250 380 Q322 372 330 316 Q334 288 314 272" fill="none" stroke="#0B1F2A" stroke-width="30" stroke-linecap="round"/>
                <path d="M250 380 Q322 372 330 316 Q334 288 314 272" fill="none" stroke="#F5A623" stroke-width="18" stroke-linecap="round"/>
                <path d="M330 316 Q334 288 314 272" fill="none" stroke="#D9822B" stroke-width="18" stroke-linecap="round"/>
              </g>
              <g class="avatar-legs">
                <g class="leg legL">
                  <path d="M172 384 L170 440" stroke="#0B1F2A" stroke-width="42" stroke-linecap="round"/>
                  <path d="M172 384 L170 440" stroke="#0A8C80" stroke-width="28" stroke-linecap="round"/>
                  <path d="M146 446 Q146 428 172 428 Q196 428 198 448 Q198 466 176 466 L150 466 Q146 466 146 458 Z" fill="#fff" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
                  <path d="M149 457 L195 457" stroke="#FF5A5F" stroke-width="8" stroke-linecap="round"/>
                </g>
                <g class="leg legR">
                  <path d="M228 384 L230 440" stroke="#0B1F2A" stroke-width="42" stroke-linecap="round"/>
                  <path d="M228 384 L230 440" stroke="#0A8C80" stroke-width="28" stroke-linecap="round"/>
                  <path d="M254 446 Q254 428 228 428 Q204 428 202 448 Q202 466 224 466 L250 466 Q254 466 254 458 Z" fill="#fff" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
                  <path d="M251 457 L205 457" stroke="#FF5A5F" stroke-width="8" stroke-linecap="round"/>
                </g>
              </g>
              <g class="avatar-torso">
                <path d="M142 282 Q200 262 258 282 L268 388 Q200 402 132 388 Z" fill="#2F80ED" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
                <path d="M158 362 Q200 374 242 362 L248 392 Q200 404 152 392 Z" fill="#2569C9" stroke="#0B1F2A" stroke-width="5" stroke-linejoin="round"/>
                <!-- Collar (بياخد لون --hair-d زي الجزء الغامق من شعر شوشة) -->
                <path class="avatar-color-secondary" d="M156 272 Q200 290 244 272 L244 284 Q200 302 156 284 Z" stroke="#0B1F2A" stroke-width="5" stroke-linejoin="round"/>
                <g class="avatar-bell">
                  <circle cx="200" cy="294" r="8" fill="#FFD23F" stroke="#0B1F2A" stroke-width="5"/>
                  <path d="M200 297 L200 301" stroke="#0B1F2A" stroke-width="3" stroke-linecap="round"/>
                </g>
                <polygon points="200.0,310.0 204.2,319.8 214.1,315.9 210.2,325.8 220.0,330.0 210.2,334.2 214.1,344.1 204.2,340.2 200.0,350.0 195.8,340.2 185.9,344.1 189.8,334.2 180.0,330.0 189.8,325.8 185.9,315.9 195.8,319.8" fill="#FFD23F" stroke="#0B1F2A" stroke-width="4" stroke-linejoin="round"/>
              </g>
            </g>

            <!-- Head -->
            <g class="avatar-head">
              <!-- Ears (واخدة avatar-hair عشان تورث الsway والdroop والperk بتاع الحالات) -->
              <g class="avatar-hair avatar-ears">
                <g class="earL">
                  <path d="M140 162 L116 54 L198 128 Z" fill="#F5A623" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
                  <path d="M145 141 L132 81 L177 122 Z" fill="#FF9DA0"/>
                </g>
                <g class="earR">
                  <path d="M260 162 L284 54 L202 128 Z" fill="#F5A623" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
                  <path d="M255 141 L268 81 L223 122 Z" fill="#FF9DA0"/>
                </g>
              </g>

              <!-- Cheek fluff -->
              <polygon points="130,192 100,200 122,212 102,224 130,232" fill="#F5A623" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
              <polygon points="270,192 300,200 278,212 298,224 270,232" fill="#F5A623" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>

              <!-- Face -->
              <ellipse cx="200" cy="198" rx="78" ry="72" fill="#F5A623" stroke="#0B1F2A" stroke-width="7"/>
              <path d="M178 130 L172 150 M200 128 L200 148 M222 130 L228 150" stroke="#D9822B" stroke-width="9" stroke-linecap="round"/>
              <ellipse cx="200" cy="234" rx="46" ry="28" fill="#FFF3E0"/>
              <ellipse cx="148" cy="228" rx="14" ry="9" fill="#FF5A5F" opacity=".35"/>
              <ellipse cx="252" cy="228" rx="14" ry="9" fill="#FF5A5F" opacity=".35"/>
              <path d="M189 212 L211 212 L200 225 Z" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="5" stroke-linejoin="round"/>
              <path d="M200 225 L200 240" stroke="#0B1F2A" stroke-width="5" stroke-linecap="round"/>
              <g class="avatar-whiskers">
                <path d="M126 210 L74 200 M126 222 L70 222 M126 234 L76 246" stroke="#0B1F2A" stroke-width="5" stroke-linecap="round"/>
                <path d="M274 210 L326 200 M274 222 L330 222 M274 234 L324 246" stroke="#0B1F2A" stroke-width="5" stroke-linecap="round"/>
              </g>

              <!-- Accessory: Bow (الفيونكة اللي بتتلون بـ --hair زي شعر شوشة) -->
              <g class="avatar-bow" transform="translate(140 140) rotate(-18)">
                <g class="bow-in">
                  <path class="avatar-color-primary" d="M-6 -2 Q-36 -26 -44 -6 Q-46 14 -8 8 Z" stroke="#0B1F2A" stroke-width="6" stroke-linejoin="round"/>
                  <path class="avatar-color-primary" d="M6 -2 Q36 -26 44 -6 Q46 14 8 8 Z" stroke="#0B1F2A" stroke-width="6" stroke-linejoin="round"/>
                  <circle class="avatar-color-secondary" r="9" stroke="#0B1F2A" stroke-width="5"/>
                  <path d="M-3 -4 Q0 -7 3 -4" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>
                </g>
              </g>

              <g class="avatar-brows">
                <g class="browL">
                  <path d="M142 160 Q162 146 186 158" fill="none" stroke="#0B1F2A" stroke-width="9" stroke-linecap="round"/>
                </g>
                <g class="browR">
                  <path d="M216 160 Q238 152 258 162" fill="none" stroke="#0B1F2A" stroke-width="9" stroke-linecap="round"/>
                </g>
              </g>

              <g class="avatar-eyes">
                <g class="avatar-eye eyeL" transform="translate(166 192)">
                  <g class="eye-open">
                    <ellipse class="sclera" rx="24" ry="27" fill="#fff" stroke="#0B1F2A" stroke-width="7"/>
                    <g class="pupil">
                      <ellipse rx="7.5" ry="13" fill="#0B1F2A"/>
                      <circle r="4" cx="-2.5" cy="-4" fill="#fff"/>
                      <circle r="2" cx="3" cy="5" fill="#fff" opacity=".8"/>
                    </g>
                    <g clip-path="url(#cat-eyeclip)">
                      <g class="lid">
                        <rect x="-30" y="-40" width="60" height="38" fill="#F5A623"/>
                        <path d="M-30 -2 L30 -2" stroke="#0B1F2A" stroke-width="6"/>
                      </g>
                    </g>
                    <ellipse rx="24" ry="27" fill="none" stroke="#0B1F2A" stroke-width="7"/>
                  </g>
                  <path class="eye-happy" d="M-22 6 Q0 -22 22 6" fill="none" stroke="#0B1F2A" stroke-width="9" stroke-linecap="round"/>
                </g>
                <g class="avatar-eye eyeR" transform="translate(234 194)">
                  <g class="eye-open">
                    <ellipse class="sclera" rx="24" ry="27" fill="#fff" stroke="#0B1F2A" stroke-width="7"/>
                    <g class="pupil">
                      <ellipse rx="7.5" ry="13" fill="#0B1F2A"/>
                      <circle r="4" cx="-2.5" cy="-4" fill="#fff"/>
                      <circle r="2" cx="3" cy="5" fill="#fff" opacity=".8"/>
                    </g>
                    <g clip-path="url(#cat-eyeclip)">
                      <g class="lid">
                        <rect x="-30" y="-40" width="60" height="38" fill="#F5A623"/>
                        <path d="M-30 -2 L30 -2" stroke="#0B1F2A" stroke-width="6"/>
                      </g>
                    </g>
                    <ellipse rx="24" ry="27" fill="none" stroke="#0B1F2A" stroke-width="7"/>
                  </g>
                  <path class="eye-happy" d="M-22 6 Q0 -22 22 6" fill="none" stroke="#0B1F2A" stroke-width="9" stroke-linecap="round"/>
                  <path class="eye-wink" d="M-20 4 Q0 -14 20 4" fill="none" stroke="#0B1F2A" stroke-width="9" stroke-linecap="round"/>
                </g>
              </g>

              <g class="avatar-mouth" transform="translate(200 244)">
                <g class="m m-smirk">
                  <path d="M-24 0 Q-12 14 0 3 Q12 14 24 0" fill="none" stroke="#0B1F2A" stroke-width="8" stroke-linecap="round"/>
                </g>
                <g class="m m-open">
                  <path d="M-36 -8 Q0 -8 36 -8 Q34 34 0 36 Q-34 34 -36 -8 Z" fill="#6E1E2B" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
                  <path d="M-30 -6 L30 -6 L28 8 L-28 8 Z" fill="#fff"/>
                  <path d="M-24 8 L-14 8 L-19 17 Z" fill="#fff" stroke="#0B1F2A" stroke-width="3" stroke-linejoin="round"/>
                  <path d="M-18 30 Q0 14 18 30 Q0 38 -18 30Z" fill="#FF5A5F"/>
                </g>
                <g class="m m-shout">
                  <path d="M-44 -10 Q0 -14 44 -10 Q48 50 0 54 Q-48 50 -44 -10 Z" fill="#6E1E2B" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
                  <path d="M-38 -8 L38 -8 L36 8 L-36 8 Z" fill="#fff"/>
                  <path d="M-32 8 L-22 8 L-27 18 Z" fill="#fff" stroke="#0B1F2A" stroke-width="3" stroke-linejoin="round"/>
                  <ellipse cx="0" cy="42" rx="22" ry="11" fill="#FF5A5F"/>
                </g>
                <g class="m m-o">
                  <ellipse cx="0" cy="10" rx="17" ry="24" fill="#6E1E2B" stroke="#0B1F2A" stroke-width="7"/>
                  <ellipse cx="0" cy="21" rx="8" ry="6" fill="#FF5A5F"/>
                </g>
                <g class="m m-flat">
                  <path d="M-24 8 L24 8" stroke="#0B1F2A" stroke-width="8" stroke-linecap="round"/>
                </g>
                <g class="m m-grit">
                  <rect x="-34" y="-4" width="68" height="26" rx="10" fill="#fff" stroke="#0B1F2A" stroke-width="7"/>
                  <path d="M-34 9 L34 9 M-12 -4 L-12 22 M12 -4 L12 22" stroke="#0B1F2A" stroke-width="4"/>
                </g>
                <g class="m m-sad">
                  <path d="M-26 20 Q0 -6 26 20" fill="none" stroke="#0B1F2A" stroke-width="8" stroke-linecap="round"/>
                </g>
                <g class="m m-wavy">
                  <path d="M-30 8 Q-20 -4 -10 8 T10 8 T30 8" fill="none" stroke="#0B1F2A" stroke-width="8" stroke-linecap="round"/>
                </g>
              </g>

              <!-- Accessories -->
              <g class="avatar-accessory avatar-glasses-nerd">
                <circle cx="166" cy="192" r="35" fill="#fff" fill-opacity=".2" stroke="#0B1F2A" stroke-width="7"/>
                <circle cx="234" cy="194" r="35" fill="#fff" fill-opacity=".2" stroke="#0B1F2A" stroke-width="7"/>
                <path d="M200 192 L200 194" stroke="#0B1F2A" stroke-width="7"/>
                <path d="M131 190 L118 186 M269 192 L282 188" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
                <path d="M146 176 Q156 168 168 168" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>
              </g>

              <g class="avatar-accessory avatar-glasses-sun">
                <g transform="translate(0 -2)">
                  <path d="M126 178 L274 178" stroke="#0B1F2A" stroke-width="9" stroke-linecap="round"/>
                  <path d="M128 172 Q128 222 168 222 Q206 222 206 178 Z" fill="#0B1F2A" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
                  <path d="M194 178 Q194 222 232 222 Q272 222 272 172 Z" fill="#0B1F2A" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
                  <path d="M142 186 L158 186 M214 186 L230 186" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".75"/>
                </g>
              </g>

              <g class="avatar-accessory avatar-sweat">
                <g class="drip">
                  <path d="M274 128 Q260 154 274 166 Q288 154 274 128 Z" fill="#7CD6FF" stroke="#0B1F2A" stroke-width="5" stroke-linejoin="round"/>
                </g>
              </g>

              <g class="avatar-accessory avatar-tear">
                <g class="drip">
                  <path d="M146 238 Q134 260 146 270 Q158 260 146 238 Z" fill="#7CD6FF" stroke="#0B1F2A" stroke-width="5" stroke-linejoin="round"/>
                </g>
              </g>

              <g class="avatar-accessory avatar-crown">
                <g class="crown-in">
                  <path d="M146 84 L146 40 L174 62 L200 24 L226 62 L254 40 L254 84 Z" fill="#FFD23F" stroke="#0B1F2A" stroke-width="7" stroke-linejoin="round"/>
                  <circle cx="200" cy="54" r="7" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="4"/>
                  <circle cx="163" cy="72" r="5" fill="#2F80ED" stroke="#0B1F2A" stroke-width="3"/>
                  <circle cx="237" cy="72" r="5" fill="#27C281" stroke="#0B1F2A" stroke-width="3"/>
                </g>
              </g>

              <g class="avatar-accessory avatar-flames">
                <g transform="translate(0 14)">
                  <path class="fl f1" d="M146 76 Q124 34 152 2 Q158 32 178 44 Q172 66 146 76Z" fill="#FFD23F" stroke="#0B1F2A" stroke-width="6" stroke-linejoin="round"/>
                  <path class="fl f2" d="M184 60 Q162 12 200 -38 Q206 4 228 20 Q218 52 184 60Z" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="6" stroke-linejoin="round"/>
                  <path class="fl f3" d="M230 66 Q220 26 250 -6 Q262 28 272 46 Q256 66 230 66Z" fill="#FFD23F" stroke="#0B1F2A" stroke-width="6" stroke-linejoin="round"/>
                </g>
              </g>
            </g>

            <!-- Arms -->
            <g class="avatar-arms">
              <g transform="translate(146 296)">
                <g class="arm armL avatar-arm-left">
                  <path d="M0 0 L0 36" fill="none" stroke="#0B1F2A" stroke-width="38" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M0 0 L0 36" fill="none" stroke="#2F80ED" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/>
                  <g transform="translate(0 36)">
                    <g class="forearm">
                      <path d="M0 0 L0 30" fill="none" stroke="#0B1F2A" stroke-width="36" stroke-linecap="round" stroke-linejoin="round"/>
                      <path d="M0 0 L0 30" fill="none" stroke="#2F80ED" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
                      <g transform="translate(0 36)">
                        <g class="hand">
                          <circle r="17" fill="#F5A623" stroke="#0B1F2A" stroke-width="7"/>
                          <path d="M-6 8 L-6 13 M0 9 L0 14 M6 8 L6 13" stroke="#0B1F2A" stroke-width="3" stroke-linecap="round"/>
                        </g>
                      </g>
                    </g>
                  </g>
                </g>
              </g>
              <g transform="translate(254 296)">
                <g class="arm armR avatar-arm-right">
                  <path d="M0 0 L0 36" fill="none" stroke="#0B1F2A" stroke-width="38" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M0 0 L0 36" fill="none" stroke="#2F80ED" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/>
                  <g transform="translate(0 36)">
                    <g class="forearm">
                      <path d="M0 0 L0 30" fill="none" stroke="#0B1F2A" stroke-width="36" stroke-linecap="round" stroke-linejoin="round"/>
                      <path d="M0 0 L0 30" fill="none" stroke="#2F80ED" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
                      <g transform="translate(0 36)">
                        <g class="hand">
                          <g class="thumb">
                            <rect x="-7" y="2" width="14" height="32" rx="7" fill="#F5A623" stroke="#0B1F2A" stroke-width="6"/>
                          </g>
                          <g class="fingers">
                            <rect x="-19" y="0" width="9" height="30" rx="4.5" fill="#F5A623" stroke="#0B1F2A" stroke-width="5"/>
                            <rect x="-8" y="0" width="9" height="38" rx="4.5" fill="#F5A623" stroke="#0B1F2A" stroke-width="5"/>
                            <rect x="3" y="0" width="9" height="36" rx="4.5" fill="#F5A623" stroke="#0B1F2A" stroke-width="5"/>
                            <rect x="13" y="0" width="8" height="28" rx="4.0" fill="#F5A623" stroke="#0B1F2A" stroke-width="5"/>
                          </g>
                          <circle r="17" fill="#F5A623" stroke="#0B1F2A" stroke-width="7"/>
                          <path d="M-6 8 L-6 13 M0 9 L0 14 M6 8 L6 13" stroke="#0B1F2A" stroke-width="3" stroke-linecap="round"/>
                        </g>
                      </g>
                    </g>
                  </g>
                </g>
              </g>
            </g>

            <!-- More Accessories -->
            <g class="avatar-accessory avatar-trophy" transform="translate(200 334) scale(.84)">
              <g class="trophy-in">
                <path d="M-34 0 L34 0 Q34 52 0 56 Q-34 52 -34 0Z" fill="#FFD23F" stroke="#0B1F2A" stroke-width="8" stroke-linejoin="round"/>
                <path d="M-34 8 Q-58 8 -54 28 Q-50 42 -30 42 M34 8 Q58 8 54 28 Q50 42 30 42" fill="none" stroke="#0B1F2A" stroke-width="8" stroke-linecap="round"/>
                <rect x="-7" y="54" width="14" height="14" fill="#FFD23F" stroke="#0B1F2A" stroke-width="6"/>
                <rect x="-26" y="66" width="52" height="16" rx="5" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="6"/>
                <path d="M-16 8 Q-20 28 -8 40" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="5" stroke-linecap="round"/>
              </g>
            </g>

            <g class="avatar-accessory avatar-clock" transform="translate(200 352) scale(.78)">
              <g class="clock-in">
                <circle cx="-27" cy="-36" r="13" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="6"/>
                <circle cx="27" cy="-36" r="13" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="6"/>
                <circle r="38" fill="#fff" stroke="#0B1F2A" stroke-width="8"/>
                <path d="M0 0 L0 -25" stroke="#0B1F2A" stroke-width="6" stroke-linecap="round"/>
                <path class="clock-hand" d="M0 0 L17 9" stroke="#FF5A5F" stroke-width="6" stroke-linecap="round"/>
                <circle r="5" fill="#0B1F2A"/>
              </g>
            </g>

            <g class="avatar-accessory avatar-bangs">
              <g transform="translate(70 96) rotate(-14)">
                <rect x="-8" y="-24" width="16" height="34" rx="8" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="6"/>
                <circle cy="24" r="9" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="6"/>
              </g>
              <g transform="translate(330 96) rotate(14)">
                <rect x="-8" y="-24" width="16" height="34" rx="8" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="6"/>
                <circle cy="24" r="9" fill="#FF5A5F" stroke="#0B1F2A" stroke-width="6"/>
              </g>
            </g>
          </g>

          <!-- Stars FX -->
          <g class="avatar-fx avatar-fx-stars">
            <polygon class="st s1" points="52.0,146.0 59.1,162.9 76.0,170.0 59.1,177.1 52.0,194.0 44.9,177.1 28.0,170.0 44.9,162.9" fill="#FFD23F" stroke="#0B1F2A" stroke-width="5" stroke-linejoin="round"/>
            <polygon class="st s2" points="352.0,162.0 359.8,182.2 380.0,190.0 359.8,197.8 352.0,218.0 344.2,197.8 324.0,190.0 344.2,182.2" fill="#fff" stroke="#0B1F2A" stroke-width="5" stroke-linejoin="round"/>
            <polygon class="st s3" points="338.0,11.0 343.7,24.3 357.0,30.0 343.7,35.7 338.0,49.0 332.3,35.7 319.0,30.0 332.3,24.3" fill="#FFD23F" stroke="#0B1F2A" stroke-width="5" stroke-linejoin="round"/>
            <polygon class="st s4" points="64.0,17.0 68.9,29.1 81.0,34.0 68.9,38.9 64.0,51.0 59.1,38.9 47.0,34.0 59.1,29.1" fill="#fff" stroke="#0B1F2A" stroke-width="5" stroke-linejoin="round"/>
          </g>
        </svg>`,
};

const OUT = '#0B1F2A';

const GROUND = `<ellipse class="avatar-fx-ground" cx="200" cy="478" rx="92" ry="12" fill="${OUT}" opacity=".3"/>`;

const FX = `<g class="avatar-fx-container">
<g class="avatar-fx avatar-fx-halo"><g class="spin"><polygon class="halo-poly" points="200.0,40.0 231.2,91.1 279.6,55.8 288.9,115.0 347.1,100.9 333.0,159.1 392.2,168.4 356.9,216.8 408.0,248.0 356.9,279.2 392.2,327.6 333.0,336.9 347.1,395.1 288.9,381.0 279.6,440.2 231.2,404.9 200.0,456.0 168.8,404.9 120.4,440.2 111.1,381.0 52.9,395.1 67.0,336.9 7.8,327.6 43.1,279.2 -8.0,248.0 43.1,216.8 7.8,168.4 67.0,159.1 52.9,100.9 111.1,115.0 120.4,55.8 168.8,91.1" stroke="${OUT}" stroke-width="7" stroke-linejoin="round"/></g></g>
<g class="avatar-fx avatar-fx-lines">
<line x1="356" y1="240" x2="452" y2="240" stroke="${OUT}" stroke-width="6" stroke-linecap="round"/><line x1="348" y1="288" x2="457" y2="323" stroke="${OUT}" stroke-width="6" stroke-linecap="round"/><line x1="326" y1="332" x2="433" y2="409" stroke="${OUT}" stroke-width="6" stroke-linecap="round"/><line x1="292" y1="366" x2="348" y2="444" stroke="${OUT}" stroke-width="6" stroke-linecap="round"/><line x1="248" y1="388" x2="283" y2="497" stroke="${OUT}" stroke-width="6" stroke-linecap="round"/><line x1="200" y1="396" x2="200" y2="528" stroke="${OUT}" stroke-width="6" stroke-linecap="round"/><line x1="152" y1="388" x2="122" y2="480" stroke="${OUT}" stroke-width="6" stroke-linecap="round"/><line x1="108" y1="366" x2="41" y2="458" stroke="${OUT}" stroke-width="6" stroke-linecap="round"/><line x1="74" y1="332" x2="-33" y2="409" stroke="${OUT}" stroke-width="6" stroke-linecap="round"/><line x1="52" y1="288" x2="-40" y2="318" stroke="${OUT}" stroke-width="6" stroke-linecap="round"/><line x1="44" y1="240" x2="-70" y2="240" stroke="${OUT}" stroke-width="6" stroke-linecap="round"/><line x1="52" y1="192" x2="-74" y2="151" stroke="${OUT}" stroke-width="6" stroke-linecap="round"/><line x1="74" y1="148" x2="-4" y2="92" stroke="${OUT}" stroke-width="6" stroke-linecap="round"/><line x1="108" y1="114" x2="41" y2="22" stroke="${OUT}" stroke-width="6" stroke-linecap="round"/><line x1="152" y1="92" x2="111" y2="-34" stroke="${OUT}" stroke-width="6" stroke-linecap="round"/><line x1="200" y1="84" x2="200" y2="-12" stroke="${OUT}" stroke-width="6" stroke-linecap="round"/><line x1="248" y1="92" x2="283" y2="-17" stroke="${OUT}" stroke-width="6" stroke-linecap="round"/><line x1="292" y1="114" x2="369" y2="7" stroke="${OUT}" stroke-width="6" stroke-linecap="round"/><line x1="326" y1="148" x2="404" y2="92" stroke="${OUT}" stroke-width="6" stroke-linecap="round"/><line x1="348" y1="192" x2="457" y2="157" stroke="${OUT}" stroke-width="6" stroke-linecap="round"/>
</g></g>`;

const STARS = `<g class="avatar-fx avatar-fx-stars">
<polygon class="st s1" points="52.0,146.0 59.1,162.9 76.0,170.0 59.1,177.1 52.0,194.0 44.9,177.1 28.0,170.0 44.9,162.9" fill="#FFD23F" stroke="${OUT}" stroke-width="5" stroke-linejoin="round"/>
<polygon class="st s2" points="352.0,162.0 359.8,182.2 380.0,190.0 359.8,197.8 352.0,218.0 344.2,197.8 324.0,190.0 344.2,182.2" fill="#fff" stroke="${OUT}" stroke-width="5" stroke-linejoin="round"/>
<polygon class="st s3" points="338.0,11.0 343.7,24.3 357.0,30.0 343.7,35.7 338.0,49.0 332.3,35.7 319.0,30.0 332.3,24.3" fill="#FFD23F" stroke="${OUT}" stroke-width="5" stroke-linejoin="round"/>
<polygon class="st s4" points="64.0,17.0 68.9,29.1 81.0,34.0 68.9,38.9 64.0,51.0 59.1,38.9 47.0,34.0 59.1,29.1" fill="#fff" stroke="${OUT}" stroke-width="5" stroke-linejoin="round"/>
</g>`;

const LEGS = `<g class="avatar-legs">
<g class="leg legL"><path d="M172 384 L170 440" stroke="${OUT}" stroke-width="42" stroke-linecap="round"/><path d="M172 384 L170 440" stroke="#0A8C80" stroke-width="28" stroke-linecap="round"/><path d="M146 446 Q146 428 172 428 Q196 428 198 448 Q198 466 176 466 L150 466 Q146 466 146 458 Z" fill="#fff" stroke="${OUT}" stroke-width="7" stroke-linejoin="round"/><path d="M149 457 L195 457" stroke="#FF5A5F" stroke-width="8" stroke-linecap="round"/></g>
<g class="leg legR"><path d="M228 384 L230 440" stroke="${OUT}" stroke-width="42" stroke-linecap="round"/><path d="M228 384 L230 440" stroke="#0A8C80" stroke-width="28" stroke-linecap="round"/><path d="M254 446 Q254 428 228 428 Q204 428 202 448 Q202 466 224 466 L250 466 Q254 466 254 458 Z" fill="#fff" stroke="${OUT}" stroke-width="7" stroke-linejoin="round"/><path d="M251 457 L205 457" stroke="#FF5A5F" stroke-width="8" stroke-linecap="round"/></g>
</g>`;

const torso = (extra = '') => `<g class="avatar-torso">
<path d="M142 282 Q200 262 258 282 L268 388 Q200 402 132 388 Z" fill="#2F80ED" stroke="${OUT}" stroke-width="7" stroke-linejoin="round"/>
<path d="M158 362 Q200 374 242 362 L248 392 Q200 404 152 392 Z" fill="#2569C9" stroke="${OUT}" stroke-width="5" stroke-linejoin="round"/>
${extra}
<polygon points="200.0,310.0 204.2,319.8 214.1,315.9 210.2,325.8 220.0,330.0 210.2,334.2 214.1,344.1 204.2,340.2 200.0,350.0 195.8,340.2 185.9,344.1 189.8,334.2 180.0,330.0 189.8,325.8 185.9,315.9 195.8,319.8" fill="#FFD23F" stroke="${OUT}" stroke-width="4" stroke-linejoin="round"/>
</g>`;

const arms = (skin, paw = true) => {
  const lines = paw ? `<path d="M-6 8 L-6 13 M0 9 L0 14 M6 8 L6 13" stroke="${OUT}" stroke-width="3" stroke-linecap="round"/>` : '';
  return `<g class="avatar-arms">
<g transform="translate(146 296)"><g class="arm armL avatar-arm-left">
<path d="M0 0 L0 36" fill="none" stroke="${OUT}" stroke-width="38" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 0 L0 36" fill="none" stroke="#2F80ED" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/>
<g transform="translate(0 36)"><g class="forearm"><path d="M0 0 L0 30" fill="none" stroke="${OUT}" stroke-width="36" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 0 L0 30" fill="none" stroke="#2F80ED" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
<g transform="translate(0 36)"><g class="hand"><circle r="17" fill="${skin}" stroke="${OUT}" stroke-width="7"/>${lines}</g></g></g></g></g></g>
<g transform="translate(254 296)"><g class="arm armR avatar-arm-right">
<path d="M0 0 L0 36" fill="none" stroke="${OUT}" stroke-width="38" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 0 L0 36" fill="none" stroke="#2F80ED" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/>
<g transform="translate(0 36)"><g class="forearm"><path d="M0 0 L0 30" fill="none" stroke="${OUT}" stroke-width="36" stroke-linecap="round" stroke-linejoin="round"/><path d="M0 0 L0 30" fill="none" stroke="#2F80ED" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"/>
<g transform="translate(0 36)"><g class="hand">
<g class="thumb"><rect x="-7" y="2" width="14" height="32" rx="7" fill="${skin}" stroke="${OUT}" stroke-width="6"/></g>
<g class="fingers"><rect x="-19" y="0" width="9" height="30" rx="4.5" fill="${skin}" stroke="${OUT}" stroke-width="5"/><rect x="-8" y="0" width="9" height="38" rx="4.5" fill="${skin}" stroke="${OUT}" stroke-width="5"/><rect x="3" y="0" width="9" height="36" rx="4.5" fill="${skin}" stroke="${OUT}" stroke-width="5"/><rect x="13" y="0" width="8" height="28" rx="4.0" fill="${skin}" stroke="${OUT}" stroke-width="5"/></g>
<circle r="17" fill="${skin}" stroke="${OUT}" stroke-width="7"/>${lines}</g></g></g></g></g></g>
</g>`;
};

const BROWS = `<g class="avatar-brows">
<g class="browL"><path d="M142 160 Q162 146 186 158" fill="none" stroke="${OUT}" stroke-width="9" stroke-linecap="round"/></g>
<g class="browR"><path d="M216 160 Q238 152 258 162" fill="none" stroke="${OUT}" stroke-width="9" stroke-linecap="round"/></g>
</g>`;

const BLUSH = `<ellipse cx="148" cy="228" rx="14" ry="9" fill="#FF5A5F" opacity=".35"/><ellipse cx="252" cy="228" rx="14" ry="9" fill="#FF5A5F" opacity=".35"/>`;

const PUPILS = {
  round:  `<circle r="13" fill="${OUT}"/><circle r="6" cx="-3" cy="-3" fill="#fff"/><circle r="2.5" cx="5" cy="5" fill="#fff" opacity=".8"/>`,
  big:    `<ellipse rx="11" ry="16" fill="${OUT}"/><circle r="4.5" cx="-3" cy="-5" fill="#fff"/><circle r="2" cx="4" cy="6" fill="#fff" opacity=".8"/>`,
  square: `<rect x="-9" y="-10" width="18" height="20" rx="4" fill="${OUT}"/><circle r="3.5" cx="-3" cy="-4" fill="#fff"/>`,
};

const eyes = (clip, lid, pup) => {
  const eye = (cls, tx, ty, wink) => `<g class="avatar-eye ${cls}" transform="translate(${tx} ${ty})">
<g class="eye-open"><ellipse class="sclera" rx="24" ry="27" fill="#fff" stroke="${OUT}" stroke-width="7"/>
<g class="pupil">${pup}</g>
<g clip-path="url(#${clip})"><g class="lid"><rect x="-30" y="-40" width="60" height="38" fill="${lid}"/><path d="M-30 -2 L30 -2" stroke="${OUT}" stroke-width="6"/></g></g>
<ellipse rx="24" ry="27" fill="none" stroke="${OUT}" stroke-width="7"/></g>
<path class="eye-happy" d="M-22 6 Q0 -22 22 6" fill="none" stroke="${OUT}" stroke-width="9" stroke-linecap="round"/>${wink ? `<path class="eye-wink" d="M-20 4 Q0 -14 20 4" fill="none" stroke="${OUT}" stroke-width="9" stroke-linecap="round"/>` : ''}</g>`;
  return `<g class="avatar-eyes">${eye('eyeL', 166, 192, false)}${eye('eyeR', 234, 194, true)}</g>`;
};

const mouths = (smirk, openExtra = '', shoutExtra = '') => `<g class="avatar-mouth" transform="translate(200 244)">
<g class="m m-smirk">${smirk}</g>
<g class="m m-open"><path d="M-36 -8 Q0 -8 36 -8 Q34 34 0 36 Q-34 34 -36 -8 Z" fill="#6E1E2B" stroke="${OUT}" stroke-width="7" stroke-linejoin="round"/><path d="M-30 -6 L30 -6 L28 8 L-28 8 Z" fill="#fff"/>${openExtra}<path d="M-18 30 Q0 14 18 30 Q0 38 -18 30Z" fill="#FF5A5F"/></g>
<g class="m m-shout"><path d="M-44 -10 Q0 -14 44 -10 Q48 50 0 54 Q-48 50 -44 -10 Z" fill="#6E1E2B" stroke="${OUT}" stroke-width="7" stroke-linejoin="round"/><path d="M-38 -8 L38 -8 L36 8 L-36 8 Z" fill="#fff"/>${shoutExtra}<ellipse cx="0" cy="42" rx="22" ry="11" fill="#FF5A5F"/></g>
<g class="m m-o"><ellipse cx="0" cy="10" rx="17" ry="24" fill="#6E1E2B" stroke="${OUT}" stroke-width="7"/><ellipse cx="0" cy="21" rx="8" ry="6" fill="#FF5A5F"/></g>
<g class="m m-flat"><path d="M-24 8 L24 8" stroke="${OUT}" stroke-width="8" stroke-linecap="round"/></g>
<g class="m m-grit"><rect x="-34" y="-4" width="68" height="26" rx="10" fill="#fff" stroke="${OUT}" stroke-width="7"/><path d="M-34 9 L34 9 M-12 -4 L-12 22 M12 -4 L12 22" stroke="${OUT}" stroke-width="4"/></g>
<g class="m m-sad"><path d="M-26 20 Q0 -6 26 20" fill="none" stroke="${OUT}" stroke-width="8" stroke-linecap="round"/></g>
<g class="m m-wavy"><path d="M-30 8 Q-20 -4 -10 8 T10 8 T30 8" fill="none" stroke="${OUT}" stroke-width="8" stroke-linecap="round"/></g>
</g>`;

const headAcc = (crownDy = 0, flamesDy = 0) => `<g class="avatar-accessory avatar-glasses-nerd">
<circle cx="166" cy="192" r="35" fill="#fff" fill-opacity=".2" stroke="${OUT}" stroke-width="7"/><circle cx="234" cy="194" r="35" fill="#fff" fill-opacity=".2" stroke="${OUT}" stroke-width="7"/>
<path d="M200 192 L200 194" stroke="${OUT}" stroke-width="7"/><path d="M131 190 L118 186 M269 192 L282 188" stroke="${OUT}" stroke-width="6" stroke-linecap="round"/><path d="M146 176 Q156 168 168 168" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/></g>
<g class="avatar-accessory avatar-glasses-sun"><g transform="translate(0 -2)">
<path d="M126 178 L274 178" stroke="${OUT}" stroke-width="9" stroke-linecap="round"/><path d="M128 172 Q128 222 168 222 Q206 222 206 178 Z" fill="${OUT}" stroke="${OUT}" stroke-width="7" stroke-linejoin="round"/><path d="M194 178 Q194 222 232 222 Q272 222 272 172 Z" fill="${OUT}" stroke="${OUT}" stroke-width="7" stroke-linejoin="round"/><path d="M142 186 L158 186 M214 186 L230 186" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".75"/></g></g>
<g class="avatar-accessory avatar-sweat"><g class="drip"><path d="M274 128 Q260 154 274 166 Q288 154 274 128 Z" fill="#7CD6FF" stroke="${OUT}" stroke-width="5" stroke-linejoin="round"/></g></g>
<g class="avatar-accessory avatar-tear"><g class="drip"><path d="M146 238 Q134 260 146 270 Q158 260 146 238 Z" fill="#7CD6FF" stroke="${OUT}" stroke-width="5" stroke-linejoin="round"/></g></g>
<g class="avatar-accessory avatar-crown" transform="translate(0 ${crownDy})"><g class="crown-in">
<path d="M146 84 L146 40 L174 62 L200 24 L226 62 L254 40 L254 84 Z" fill="#FFD23F" stroke="${OUT}" stroke-width="7" stroke-linejoin="round"/><circle cx="200" cy="54" r="7" fill="#FF5A5F" stroke="${OUT}" stroke-width="4"/><circle cx="163" cy="72" r="5" fill="#2F80ED" stroke="${OUT}" stroke-width="3"/><circle cx="237" cy="72" r="5" fill="#27C281" stroke="${OUT}" stroke-width="3"/></g></g>
<g class="avatar-accessory avatar-flames" transform="translate(0 ${flamesDy})"><g transform="translate(0 14)">
<path class="fl f1" d="M146 76 Q124 34 152 2 Q158 32 178 44 Q172 66 146 76Z" fill="#FFD23F" stroke="${OUT}" stroke-width="6" stroke-linejoin="round"/><path class="fl f2" d="M184 60 Q162 12 200 -38 Q206 4 228 20 Q218 52 184 60Z" fill="#FF5A5F" stroke="${OUT}" stroke-width="6" stroke-linejoin="round"/><path class="fl f3" d="M230 66 Q220 26 250 -6 Q262 28 272 46 Q256 66 230 66Z" fill="#FFD23F" stroke="${OUT}" stroke-width="6" stroke-linejoin="round"/></g></g>`;

const BODY_ACC = `<g class="avatar-accessory avatar-trophy" transform="translate(200 334) scale(.84)"><g class="trophy-in">
<path d="M-34 0 L34 0 Q34 52 0 56 Q-34 52 -34 0Z" fill="#FFD23F" stroke="${OUT}" stroke-width="8" stroke-linejoin="round"/><path d="M-34 8 Q-58 8 -54 28 Q-50 42 -30 42 M34 8 Q58 8 54 28 Q50 42 30 42" fill="none" stroke="${OUT}" stroke-width="8" stroke-linecap="round"/><rect x="-7" y="54" width="14" height="14" fill="#FFD23F" stroke="${OUT}" stroke-width="6"/><rect x="-26" y="66" width="52" height="16" rx="5" fill="#FF5A5F" stroke="${OUT}" stroke-width="6"/><path d="M-16 8 Q-20 28 -8 40" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="5" stroke-linecap="round"/></g></g>
<g class="avatar-accessory avatar-clock" transform="translate(200 352) scale(.78)"><g class="clock-in">
<circle cx="-27" cy="-36" r="13" fill="#FF5A5F" stroke="${OUT}" stroke-width="6"/><circle cx="27" cy="-36" r="13" fill="#FF5A5F" stroke="${OUT}" stroke-width="6"/><circle r="38" fill="#fff" stroke="${OUT}" stroke-width="8"/><path d="M0 0 L0 -25" stroke="${OUT}" stroke-width="6" stroke-linecap="round"/><path class="clock-hand" d="M0 0 L17 9" stroke="#FF5A5F" stroke-width="6" stroke-linecap="round"/><circle r="5" fill="${OUT}"/></g></g>
<g class="avatar-accessory avatar-bangs">
<g transform="translate(70 96) rotate(-14)"><rect x="-8" y="-24" width="16" height="34" rx="8" fill="#FF5A5F" stroke="${OUT}" stroke-width="6"/><circle cy="24" r="9" fill="#FF5A5F" stroke="${OUT}" stroke-width="6"/></g>
<g transform="translate(330 96) rotate(14)"><rect x="-8" y="-24" width="16" height="34" rx="8" fill="#FF5A5F" stroke="${OUT}" stroke-width="6"/><circle cy="24" r="9" fill="#FF5A5F" stroke="${OUT}" stroke-width="6"/></g></g>`;

const makeAvatar = ({ id, cls, label, head, skin, tail = '', torsoExtra = '', paw = true }) => ({
  svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-40 -56 480 556" class="avatar-svg ${cls}" data-state="idle" role="img" aria-label="${label}">
<defs><clipPath id="${id}-eyeclip"><ellipse rx="24" ry="27"/></clipPath></defs>
${GROUND}${FX}
<g class="avatar-rig">
<g class="avatar-body">${tail}${LEGS}${torso(torsoExtra)}</g>
<g class="avatar-head">${head}</g>
${arms(skin, paw)}
${BODY_ACC}
</g>
${STARS}
</svg>`,
});

/* ============================================================
   UNICORN — نجمة | الاكسسوار: العُرف + الديل (--hair)
   ============================================================ */
export const UNICORN = makeAvatar({
  id: 'unicorn', cls: 'avatar-unicorn', label: 'نجمة، يونيكورن يلا كلاس', skin: '#FDF3E7',
  tail: `<g class="avatar-tail"><path class="avatar-color-primary" d="M250 382 Q312 374 322 330 Q330 300 312 272 Q342 296 338 332 Q332 374 252 394 Z" stroke="${OUT}" stroke-width="7" stroke-linejoin="round"/></g>`,
  head: `<g class="avatar-hair avatar-ears">
<path d="M150 142 L134 82 L186 118 Z" fill="#FDF3E7" stroke="${OUT}" stroke-width="7" stroke-linejoin="round"/><path d="M250 142 L266 82 L214 118 Z" fill="#FDF3E7" stroke="${OUT}" stroke-width="7" stroke-linejoin="round"/>
<path d="M152 128 L144 96 L172 116 Z" fill="#FF9DA0"/><path d="M248 128 L256 96 L228 116 Z" fill="#FF9DA0"/></g>
<ellipse cx="200" cy="198" rx="78" ry="72" fill="#FDF3E7" stroke="${OUT}" stroke-width="7"/>
<ellipse cx="200" cy="238" rx="42" ry="26" fill="#F4D9B5"/>
<ellipse cx="186" cy="230" rx="4" ry="6" fill="${OUT}" opacity=".65"/><ellipse cx="214" cy="230" rx="4" ry="6" fill="${OUT}" opacity=".65"/>
${BLUSH}
<g class="avatar-hair avatar-mane">
<path class="avatar-color-primary" d="M130 150 Q136 104 164 80 Q160 106 178 94 Q186 62 212 58 Q204 88 224 82 Q240 60 264 72 Q248 94 264 98 Q286 96 292 124 Q272 124 274 150 Q200 122 130 150 Z" stroke="${OUT}" stroke-width="7" stroke-linejoin="round"/>
<path class="avatar-color-secondary" d="M168 108 Q186 84 206 80 Q198 100 214 96 Q232 82 248 88 Q236 104 250 110 Q200 96 168 108 Z" opacity=".5"/>
<g class="avatar-horn">
<path d="M188 128 L200 46 L212 128 Z" fill="#FFD23F" stroke="${OUT}" stroke-width="6" stroke-linejoin="round"/>
<path d="M192 106 L209 100 M195 84 L206 79 M197 66 L204 62" stroke="${OUT}" stroke-width="4" stroke-linecap="round"/>
<path class="horn-glint" d="M196 96 L199 76" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/></g></g>
${BROWS}${eyes('unicorn-eyeclip', '#FDF3E7', PUPILS.round)}
${mouths(`<path d="M-22 2 Q0 14 22 2" fill="none" stroke="${OUT}" stroke-width="8" stroke-linecap="round"/>`)}
${headAcc(26, 8)}`,
});

/* ============================================================
   DOG — بندق | الاكسسوار: الكاب (--hair) + بقعة العين (--hair-d)
   ============================================================ */
export const DOG = makeAvatar({
  id: 'dog', cls: 'avatar-dog', label: 'بندق، كلب يلا كلاس', skin: '#C98A4B',
  tail: `<g class="avatar-tail">
<path d="M250 380 Q318 368 324 320 Q328 294 308 280" fill="none" stroke="${OUT}" stroke-width="30" stroke-linecap="round"/>
<path d="M250 380 Q318 368 324 320 Q328 294 308 280" fill="none" stroke="#C98A4B" stroke-width="18" stroke-linecap="round"/>
<path d="M324 320 Q328 294 308 280" fill="none" stroke="#F4D9B5" stroke-width="18" stroke-linecap="round"/></g>`,
  head: `<ellipse cx="200" cy="198" rx="78" ry="72" fill="#C98A4B" stroke="${OUT}" stroke-width="7"/>
<ellipse class="avatar-color-secondary" cx="236" cy="196" rx="33" ry="35" opacity=".45"/>
<ellipse cx="200" cy="240" rx="44" ry="26" fill="#F4D9B5"/>
${BLUSH}
<path d="M188 218 L212 218 Q214 230 200 234 Q186 230 188 218 Z" fill="${OUT}"/>
<g class="avatar-dog-ears">
<path class="dog-earL" d="M134 138 Q104 146 100 196 Q98 234 122 242 Q136 244 138 212 Q140 174 146 146 Z" fill="#A9713A" stroke="${OUT}" stroke-width="7" stroke-linejoin="round"/>
<path class="dog-earR" d="M266 138 Q296 146 300 196 Q302 234 278 242 Q264 244 262 212 Q260 174 254 146 Z" fill="#A9713A" stroke="${OUT}" stroke-width="7" stroke-linejoin="round"/></g>
<g class="avatar-cap"><g class="cap-in">
<path class="avatar-color-primary" d="M126 146 Q140 88 200 86 Q260 88 274 146 Q200 124 126 146 Z" stroke="${OUT}" stroke-width="7" stroke-linejoin="round"/>
<path class="avatar-color-secondary" d="M262 138 Q310 132 322 148 Q306 160 258 148 Z" stroke="${OUT}" stroke-width="6" stroke-linejoin="round"/>
<circle class="avatar-color-secondary" cx="200" cy="88" r="7" stroke="${OUT}" stroke-width="5"/>
<path d="M158 118 Q168 100 186 94" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/></g></g>
${BROWS}${eyes('dog-eyeclip', '#C98A4B', PUPILS.round)}
${mouths(
  `<path d="M-24 -2 Q-12 12 0 2 Q12 12 24 -2" fill="none" stroke="${OUT}" stroke-width="8" stroke-linecap="round"/><path d="M-7 2 Q-8 22 0 25 Q8 22 7 2 Z" fill="#FF5A5F" stroke="${OUT}" stroke-width="4" stroke-linejoin="round"/>`,
  `<path d="M-24 8 L-14 8 L-19 17 Z" fill="#fff" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>`,
  `<path d="M-32 8 L-22 8 L-27 18 Z" fill="#fff" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/>`)}
${headAcc(30, 30)}`,
});

/* ============================================================
   ALIEN — زوزو | الاكسسوار: لمبات قرون الاستشعار (--hair)
   ============================================================ */
export const ALIEN = makeAvatar({
  id: 'alien', cls: 'avatar-alien', label: 'زوزو، فضائي يلا كلاس', skin: '#8FE388',
  head: `<ellipse cx="200" cy="198" rx="78" ry="72" fill="#8FE388" stroke="${OUT}" stroke-width="7"/>
<ellipse cx="200" cy="140" rx="9" ry="5" fill="#5BBF6A" opacity=".7"/>
${BLUSH}
<g class="avatar-hair avatar-antennae">
<path d="M172 132 Q154 102 140 82" fill="none" stroke="${OUT}" stroke-width="7" stroke-linecap="round"/><path d="M228 132 Q246 102 260 82" fill="none" stroke="${OUT}" stroke-width="7" stroke-linecap="round"/>
<circle class="avatar-color-secondary" cx="172" cy="132" r="7" stroke="${OUT}" stroke-width="5"/><circle class="avatar-color-secondary" cx="228" cy="132" r="7" stroke="${OUT}" stroke-width="5"/>
<g class="ant-bulb bulbL"><circle class="avatar-color-primary" cx="136" cy="72" r="12" stroke="${OUT}" stroke-width="6"/><circle cx="132" cy="68" r="3.5" fill="#fff" opacity=".85"/></g>
<g class="ant-bulb bulbR"><circle class="avatar-color-primary" cx="264" cy="72" r="12" stroke="${OUT}" stroke-width="6"/><circle cx="260" cy="68" r="3.5" fill="#fff" opacity=".85"/></g></g>
${BROWS}${eyes('alien-eyeclip', '#8FE388', PUPILS.big)}
${mouths(`<path d="M-16 2 Q0 12 16 2" fill="none" stroke="${OUT}" stroke-width="8" stroke-linecap="round"/>`)}
${headAcc(40, 36)}`,
});

/* ============================================================
   ROBOT — روبو | الاكسسوار: لمبة الأنتينا (--hair) + البودات (--hair-d)
   ============================================================ */
export const ROBOT = makeAvatar({
  id: 'robot', cls: 'avatar-robot', label: 'روبو، روبوت يلا كلاس', skin: '#C9D6E3', paw: false,
  torsoExtra: `<circle cx="184" cy="376" r="5" fill="#FFD23F" stroke="${OUT}" stroke-width="3"/><circle cx="200" cy="376" r="5" fill="#FF5A5F" stroke="${OUT}" stroke-width="3"/><circle cx="216" cy="376" r="5" fill="#27C281" stroke="${OUT}" stroke-width="3"/>`,
  head: `<g class="avatar-antenna">
<path d="M200 122 L200 76" stroke="${OUT}" stroke-width="7" stroke-linecap="round"/>
<g class="ant-bulb"><circle class="avatar-color-primary" cx="200" cy="66" r="11" stroke="${OUT}" stroke-width="6"/><circle cx="196" cy="62" r="3" fill="#fff" opacity=".85"/></g></g>
<g class="avatar-pods">
<rect class="avatar-color-secondary" x="108" y="176" width="16" height="46" rx="8" stroke="${OUT}" stroke-width="6"/>
<rect class="avatar-color-secondary" x="276" y="176" width="16" height="46" rx="8" stroke="${OUT}" stroke-width="6"/></g>
<rect x="124" y="122" width="152" height="170" rx="26" fill="#C9D6E3" stroke="${OUT}" stroke-width="7"/>
<rect x="134" y="144" width="132" height="122" rx="18" fill="#EAF4FB" stroke="${OUT}" stroke-width="5"/>
<circle cx="152" cy="278" r="5" fill="#8FA3B8" stroke="${OUT}" stroke-width="4"/><circle cx="248" cy="278" r="5" fill="#8FA3B8" stroke="${OUT}" stroke-width="4"/>
${BLUSH}
${BROWS}${eyes('robot-eyeclip', '#EAF4FB', PUPILS.square)}
${mouths(`<path d="M-20 2 L-9 7 M-4 9 L4 9 M9 7 L20 2" stroke="${OUT}" stroke-width="8" stroke-linecap="round"/>`)}
${headAcc(36, 34)}`,
});

/* ============================================================
   PANDA — بمبو | الاكسسوار: عصابة الراس (--hair) + العقدة (--hair-d)
   ============================================================ */
export const PANDA = makeAvatar({
  id: 'panda', cls: 'avatar-panda', label: 'بمبو، باندا يلا كلاس', skin: '#263238', paw: false,
  tail: `<g class="avatar-tail"><circle cx="272" cy="380" r="12" fill="#fff" stroke="${OUT}" stroke-width="6"/></g>`,
  head: `<g class="avatar-hair avatar-ears">
<circle cx="150" cy="126" r="27" fill="#263238" stroke="${OUT}" stroke-width="7"/><circle cx="250" cy="126" r="27" fill="#263238" stroke="${OUT}" stroke-width="7"/>
<circle cx="150" cy="126" r="12" fill="#4A5A63"/><circle cx="250" cy="126" r="12" fill="#4A5A63"/></g>
<ellipse cx="200" cy="198" rx="78" ry="72" fill="#fff" stroke="${OUT}" stroke-width="7"/>
<ellipse cx="166" cy="198" rx="30" ry="36" fill="#263238" transform="rotate(-14 166 198)"/>
<ellipse cx="234" cy="200" rx="30" ry="36" fill="#263238" transform="rotate(14 234 200)"/>
${BLUSH}
<path d="M190 218 L210 218 Q212 228 200 233 Q188 228 190 218 Z" fill="#263238" stroke="${OUT}" stroke-width="4" stroke-linejoin="round"/>
<g class="avatar-band">
<path class="avatar-color-primary" d="M142 148 Q200 84 258 148 Q200 116 142 148 Z" stroke="${OUT}" stroke-width="6" stroke-linejoin="round"/>
<g transform="translate(262 146)"><g class="band-knot">
<rect class="avatar-color-secondary" x="0" y="-5" width="24" height="10" rx="5" transform="rotate(-30)" stroke="${OUT}" stroke-width="4"/>
<rect class="avatar-color-secondary" x="0" y="-4" width="21" height="9" rx="4.5" transform="rotate(14)" stroke="${OUT}" stroke-width="4"/>
<circle class="avatar-color-primary" r="7" stroke="${OUT}" stroke-width="4"/></g></g></g>
${BROWS}${eyes('panda-eyeclip', '#263238', PUPILS.round)}
${mouths(`<path d="M-22 0 Q0 14 22 0" fill="none" stroke="${OUT}" stroke-width="8" stroke-linecap="round"/>`)}
${headAcc(26, 26)}`,
});
