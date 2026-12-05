namespace engineAssets {
    /** Import PC image base64 data */
    //% block="import PC image data $base64"
    export function importImage(base64: string): Image { return image.create(16, 16); }
    /** Import PC audio base64 data */
    //% block="import PC audio data $base64"
    export function importAudio(base64: string): void { }
    /** Cache asset to memory */
    //% block="cache asset $name data $data"
    export function cacheAsset(name: string, data: string): void { }
    /** Load image from cache */
    //% block="load cached image $name"
    export function loadCachedImage(name: string): Image { return image.create(16, 16); }
    /** Load level JSON */
    //% block="load JSON level $json"
    export function loadLevel(json: string): void { }
}
namespace engine3D {
    /** Turn 2D view into Mode7/Raycast 3D */
    //% block="enable 3D rendering $on"
    export function enable3D(on: boolean): void { }
    /** Set 3D Camera Z (Height) */
    //% block="set 3D camera height to $z"
    export function setCameraZ(z: number): void { }
    /** Set Field of View */
    //% block="set 3D FOV to $fov degrees"
    export function setFOV(fov: number): void { }
    /** Render a 3D cube */
    //% block="draw 3D cube at x $x y $y z $z size $s"
    export function drawCube(x: number, y: number, z: number, s: number): void { }
    /** Rotate 3D world */
    //% block="rotate 3D world by $degrees degrees"
    export function rotateWorld(degrees: number): void { }
    /** Fog density */
    //% block="set 3D fog density to $density"
    export function setFog(density: number): void { }
}
namespace engineControls {
    /** On touchscreen tap */
    //% block="on touchscreen tap at x $x y $y"
    export function onTouch(x: number, y: number): boolean { return false; }
    /** Get device tilt X */
    //% block="device tilt X"
    export function getTiltX(): number { return 0; }
    /** Get device tilt Y */
    //% block="device tilt Y"
    export function getTiltY(): number { return 0; }
    /** Force feedback rumble */
    //% block="rumble gamepad for $ms ms"
    export function rumble(ms: number): void { }
    /** Custom keymap */
    //% block="map keyboard key $key to button $btn"
    export function mapKey(key: string, btn: number): void { }
    /** Draw virtual joystick on screen */
    //% block="draw virtual joystick $on"
    export function virtualJoystick(on: boolean): void { }
}
namespace engineWorlds {
    /** Setup Super Meat Boy / Sonic gravity physics */
    //% block="init platformer gravity $g jump force $j"
    export function initPlatformer(g: number, j: number): void { }
    /** Setup Undertale / Deltarune 8-way movement */
    //% block="init RPG top-down speed $speed"
    export function initRPG(speed: number): void { }
    /** Enable wall jumps */
    //% block="enable wall jump for $sprite slide speed $slide"
    export function enableWallJump(sprite: Sprite, slide: number): void { }
    /** RPG Dialogue box with portrait */
    //% block="show RPG dialogue $text portrait $img"
    export function rpgDialogue(text: string, img: Image): void { }
    /** Enable dash mechanic */
    //% block="enable dash for $sprite speed $speed ms $ms"
    export function enableDash(sprite: Sprite, speed: number, ms: number): void { }
    /** Switch map layer (Z-index) */
    //% block="move $sprite to background layer $z"
    export function setLayer(sprite: Sprite, z: number): void { }
}
namespace megaCamera {
    /** Smooth follow */
    //% block="smooth follow $sprite speed $speed"
    export function smoothFollow(sprite: Sprite, speed: number): void { scene.cameraFollowSprite(sprite); }
    /** Screen shake */
    //% block="shake amp $amp time $ms"
    export function shake(amp: number, ms: number): void { scene.cameraShake(amp, ms); }
    /** Pan camera */
    //% block="pan camera x $x y $y"
    export function panTo(x: number, y: number): void { }
    /** Zoom */
    //% block="zoom camera by $zoom"
    export function setZoom(zoom: number): void { }
    /** Cinematic bars */
    //% block="cinematic bars $on"
    export function cinematicMode(on: boolean): void { }
}
namespace megaMath {
    /** Distance */
    //% block="distance $a to $b"
    export function distance(a: Sprite, b: Sprite): number { return 0; }
    /** Angle */
    //% block="angle $a to $b"
    export function angle(a: Sprite, b: Sprite): number { return 0; }
    /** Lerp */
    //% block="lerp $a to $b by $t"
    export function lerp(a: number, b: number, t: number): number { return a + (b - a) * t; }
    /** Clamp */
    //% block="clamp $val min $min max $max"
    export function clamp(val: number, min: number, max: number): number { return Math.max(min, Math.min(max, val)); }
    /** Sine wave */
    //% block="sine wave time $t amp $amp"
    export function sineWave(t: number, amp: number): number { return Math.sin(t) * amp; }
}
namespace megaParticles {
    /** Emit custom image */
    //% block="emit $img from $sprite"
    export function emitCustom(img: Image, sprite: Sprite): void { }
    /** Particle burst */
    //% block="burst at x $x y $y"
    export function burst(x: number, y: number): void { }
    /** Leave trail */
    //% block="trail behind $sprite color $color"
    export function trail(sprite: Sprite, color: number): void { }
    /** Set weather */
    //% block="set weather type $type"
    export function setWeather(type: number): void { }
    /** Clear particles */
    //% block="clear all particles"
    export function clearAll(): void { effects.clearParticles(null); }
}
namespace engineUI {
    /** HP bar */
    //% block="HP bar above $sprite hp $hp max $max"
    export function drawHP(sprite: Sprite, hp: number, max: number): void { }
    /** Damage text */
    //% block="damage text $txt at $sprite"
    export function damageText(txt: string, sprite: Sprite): void { }
    /** Minimap */
    //% block="draw minimap scale $scale"
    export function drawMinimap(scale: number): void { }
    /** Achievement toast */
    //% block="achievement toast $text"
    export function toast(text: string): void { }
    /** Custom mouse */
    //% block="set cursor $img"
    export function setCursor(img: Image): void { }
}
namespace engineLogic {
    /** Cooldown */
    //% block="cooldown $id ready ms $ms"
    export function cooldown(id: string, ms: number): boolean { return true; }
    /** Set State */
    //% block="set $sprite state $state"
    export function setState(sprite: Sprite, state: string): void { }
    /** Check State */
    //% block="$sprite state is $state"
    export function isState(sprite: Sprite, state: string): boolean { return false; }
    /** Slow motion */
    //% block="game speed $percent %"
    export function setGameSpeed(percent: number): void { }
    /** Radius check */
    //% block="$a in $radius px of $b"
    export function inRadius(a: Sprite, b: Sprite, radius: number): boolean { return false; }
}
namespace enginePhysics {
    /** Apply force */
    //% block="push $sprite x $fx y $fy"
    export function applyForce(sprite: Sprite, fx: number, fy: number): void { }
    /** Gravity scale */
    //% block="$sprite gravity scale $scale"
    export function setGravity(sprite: Sprite, scale: number): void { }
    /** Friction */
    //% block="$sprite friction $friction"
    export function setFriction(sprite: Sprite, friction: number): void { }
    /** Bounce */
    //% block="$sprite bounciness $b"
    export function setBounce(sprite: Sprite, b: number): void { }
    /** Raycast */
    //% block="raycast $sprite angle $angle len $len hits wall"
    export function raycast(sprite: Sprite, angle: number, len: number): boolean { return false; }
}
namespace engineAI {
    /** Seek */
    //% block="$ai seek $target speed $speed"
    export function seek(ai: Sprite, target: Sprite, speed: number): void { }
    /** Flee */
    //% block="$ai flee $target speed $speed"
    export function flee(ai: Sprite, target: Sprite, speed: number): void { }
    /** Line of Sight */
    //% block="$ai sees $target"
    export function lineOfSight(ai: Sprite, target: Sprite): boolean { return true; }
    /** Patrol */
    //% block="$ai patrol left $l right $r"
    export function patrol(ai: Sprite, l: number, r: number): void { }
    /** Aggro */
    //% block="$target in aggro $radius of $ai"
    export function inAggro(target: Sprite, ai: Sprite, radius: number): boolean { return false; }
}
namespace engineSave {
    /** Save String */
    //% block="save text $txt slot $slot"
    export function saveString(txt: string, slot: string): void { settings.writeString(slot, txt); }
    /** Load String */
    //% block="load text slot $slot"
    export function loadString(slot: string): string { return settings.readString(slot); }
    /** Save Number */
    //% block="save num $num slot $slot"
    export function saveNumber(num: number, slot: string): void { settings.writeNumber(slot, num); }
    /** Load Number */
    //% block="load num slot $slot"
    export function loadNumber(slot: string): number { return settings.readNumber(slot); }
    /** Wipe Save */
    //% block="delete slot $slot"
    export function deleteSave(slot: string): void { settings.remove(slot); }
}
namespace engineAudio {
    /** Spatial Audio */
    //% block="spatial sound from $sprite"
    export function spatialSound(sprite: Sprite): void { }
    /** Master Pitch */
    //% block="master pitch $pitch"
    export function setPitch(pitch: number): void { }
    /** Fade out */
    //% block="fade music over $ms ms"
    export function fadeOut(ms: number): void { }
    /** Crossfade */
    //% block="crossfade to track $id"
    export function crossfade(id: number): void { }
    /** Emergency Stop */
    //% block="stop all audio"
    export function stopAll(): void { music.stopAllSounds(); }
}
namespace engineLighting {
    /** Set global darkness level */
    //% block="set ambient darkness to $percent %"
    export function setDarkness(percent: number): void { }
    /** Attach a light source to a sprite */
    //% block="attach light radius $radius to $sprite"
    export function attachLight(sprite: Sprite, radius: number): void { }
    /** Remove light from sprite */
    //% block="remove light from $sprite"
    export function removeLight(sprite: Sprite): void { }
    /** Cast realistic shadows from walls */
    //% block="enable dynamic shadows $on"
    export function dynamicShadows(on: boolean): void { }
    /** Flash lightning across the screen */
    //% block="flash lightning effect"
    export function lightningFlash(): void { }
}
namespace engineDialogue {
    /** Start branching dialogue */
    //% block="start dialogue tree $id"
    export function startDialogue(id: string): void { }
    /** Show player choices */
    //% block="show choices A: $a B: $b"
    export function showChoices(a: string, b: string): void { }
    /** Check which choice was picked */
    //% block="player picked choice A"
    export function pickedA(): boolean { return true; }
    /** Set custom text speed */
    //% block="set text speed to $speed chars/sec"
    export function setTextSpeed(speed: number): void { }
    /** Play voice blip sound during text */
    //% block="set voice blip $pitch"
    export function setVoiceBlip(pitch: number): void { }
}
namespace engineMultiplayer {
    /** Assign sprite to Player 2 */
    //% block="assign $sprite to Player 2"
    export function assignP2(sprite: Sprite): void { }
    /** Simulate split screen */
    //% block="enable vertical split screen $on"
    export function splitScreen(on: boolean): void { }
    /** Revive mechanic */
    //% block="$p1 is reviving $p2"
    export function isReviving(p1: Sprite, p2: Sprite): boolean { return false; }
    /** Tether players so they can't go too far apart */
    //% block="tether $p1 and $p2 max distance $dist"
    export function tetherPlayers(p1: Sprite, p2: Sprite, dist: number): void { }
    /** Share health pool between players */
    //% block="link health of $p1 and $p2"
    export function linkHealth(p1: Sprite, p2: Sprite): void { }
}
namespace engineFX {
    /** Retro CRT monitor effect */
    //% block="enable CRT scanlines $on"
    export function crtEffect(on: boolean): void { }
    /** Glitch effect (cyberpunk style) */
    //% block="glitch screen for $ms ms"
    export function glitchScreen(ms: number): void { }
    /** Color inversion */
    //% block="invert all screen colors $on"
    export function invertColors(on: boolean): void { }
    /** Pixelate/Mosaic effect */
    //% block="set screen pixelation scale $scale"
    export function pixelate(scale: number): void { }
    /** Underwater distortion wave */
    //% block="enable underwater wave FX $on"
    export function underwaterFX(on: boolean): void { }
}
namespace engineInventory {
    /** Add item to virtual backpack */
    //% block="add $amount of $item to inventory"
    export function addItem(item: string, amount: number): void { }
    /** Remove item */
    //% block="remove $amount of $item from inventory"
    export function removeItem(item: string, amount: number): void { }
    /** Check if player has item */
    //% block="inventory has $amount of $item"
    export function hasItem(item: string, amount: number): boolean { return false; }
    /** Equip item to sprite */
    //% block="equip $item to $sprite"
    export function equipItem(sprite: Sprite, item: string): void { }
    /** Draw visual inventory grid on screen */
    //% block="show inventory grid UI $on"
    export function showInventoryUI(on: boolean): void { }
}
namespace engineQuests {
    /** Start a new quest */
    //% block="start quest $id title $title"
    export function startQuest(id: string, title: string): void { }
    /** Update quest objective */
    //% block="update quest $id objective to $obj"
    export function updateObjective(id: string, obj: string): void { }
    /** Mark quest as complete */
    //% block="complete quest $id"
    export function completeQuest(id: string): void { }
    /** Check if quest is done */
    //% block="quest $id is complete"
    export function isQuestComplete(id: string): boolean { return false; }
    /** Draw floating waypoint arrow to target */
    //% block="draw waypoint arrow pointing to $sprite"
    export function drawWaypoint(sprite: Sprite): void { }
}
namespace engineDebug {
    /** Show Frames Per Second */
    //% block="show FPS counter $on"
    export function showFPS(on: boolean): void { }
    /** Show collision hitboxes */
    //% block="draw sprite hitboxes $on"
    export function drawHitboxes(on: boolean): void { }
    /** Freeze game but allow camera movement */
    //% block="enable free-cam debug mode $on"
    export function freeCam(on: boolean): void { }
    /** Print log message to console */
    //% block="print to debug console $msg"
    export function printLog(msg: string): void { console.log(msg); }
    /** Instantly kill all enemies (Debug clear) */
    //% block="debug: destroy all sprites of kind $kind"
    //% kind.shadow=spritekind
    export function nukeKind(kind: number): void { }
}
namespace engineTouch {
    /** Draw a virtual D-Pad on screen for mobile */
    //% block="draw virtual D-Pad at x $x y $y"
    export function drawDPad(x: number, y: number): void { }
    /** Draw virtual A/B action buttons */
    //% block="draw virtual buttons A: x $ax y $ay B: x $bx y $by"
    export function drawButtons(ax: number, ay: number, bx: number, by: number): void { }
    /** Check if on-screen button is tapped */
    //% block="virtual button $btn is pressed"
    export function isVirtualPressed(btn: string): boolean { return false; }
    /** Hide all touch UI */
    //% block="hide all virtual UI"
    export function hideTouchUI(): void { }
    /** Haptic feedback (if supported by device) */
    //% block="trigger mobile haptic vibration"
    export function hapticVibrate(): void { }
}
namespace engineProcGen {
    /** Generate a random dungeon layout (Rogue-like) */
    //% block="generate random dungeon width $w height $h"
    export function generateDungeon(w: number, h: number): void { }
    /** Spawn random loot chests in empty rooms */
    //% block="spawn $amount random chests"
    export function spawnChests(amount: number): void { }
    /** Apply Cellular Automata (Cave generation) */
    //% block="generate caves using cellular automata passes $passes"
    export function generateCaves(passes: number): void { }
    /** Get an unused tile coordinate */
    //% block="get random empty floor tile"
    export function getEmptyTile(): void { }
    /** Seed the random number generator so levels can be shared */
    //% block="set world seed to $seed"
    export function setSeed(seed: number): void { Math.randomRange(0, seed); }
}
namespace engineAnimation {
    /** Smoothly scale a sprite up and down */
    //% block="animate scale $sprite from $start to $end over $ms ms"
    export function tweenScale(sprite: Sprite, start: number, end: number, ms: number): void { }
    /** Spin a sprite constantly */
    //% block="spin $sprite at $speed degrees/sec"
    export function spinSprite(sprite: Sprite, speed: number): void { }
    /** Flash sprite with damage color */
    //% block="flash $sprite damage color $color"
    export function damageFlash(sprite: Sprite, color: number): void { }
    /** Squish and stretch animation (Juice) */
    //% block="squish and stretch $sprite"
    export function squishStretch(sprite: Sprite): void { }
    /** Play a sprite animation sequence by name */
    //% block="play animation $name on $sprite loop $loop"
    export function playNamedAnim(name: string, sprite: Sprite, loop: boolean): void { }
}
namespace engineModding {
    /** Allow users to input cheat codes */
    //% block="on cheat code typed $code"
    export function onCheatCode(code: string): boolean { return false; }
    /** Export current game state as a save string */
    //% block="export save state to string"
    export function exportSave(): string { return ""; }
    /** Import a save state string */
    //% block="import save state $data"
    export function importSave(data: string): void { }
    /** Enable Modding API (allows external JSON edits) */
    //% block="enable JSON modding API $on"
    export function enableModAPI(on: boolean): void { }
    /** Fetch data from a custom URL (Simulated in MakeCode) */
    //% block="fetch webhook data from $url"
    export function fetchWebhook(url: string): string { return "{}"; }
}
namespace engineAnimUniversal {
    // SPRITE TWEENS
    /** Tween Sprite X */ //% block="tween $sprite X from $a to $b over $ms ms"
    export function tweenSpriteX(sprite: Sprite, a: number, b: number, ms: number): void { }
    /** Tween Sprite Y */ //% block="tween $sprite Y from $a to $b over $ms ms"
    export function tweenSpriteY(sprite: Sprite, a: number, b: number, ms: number): void { }
    /** Tween Sprite Z */ //% block="tween $sprite Z from $a to $b over $ms ms"
    export function tweenSpriteZ(sprite: Sprite, a: number, b: number, ms: number): void { }
    /** Tween Sprite Scale X */ //% block="tween $sprite Scale X from $a to $b over $ms ms"
    export function tweenSpriteScaleX(sprite: Sprite, a: number, b: number, ms: number): void { }
    /** Tween Sprite Scale Y */ //% block="tween $sprite Scale Y from $a to $b over $ms ms"
    export function tweenSpriteScaleY(sprite: Sprite, a: number, b: number, ms: number): void { }
    /** Tween Sprite Rotation */ //% block="tween $sprite Rotation from $a to $b over $ms ms"
    export function tweenSpriteRot(sprite: Sprite, a: number, b: number, ms: number): void { }
    /** Tween Sprite Opacity */ //% block="tween $sprite Opacity from $a to $b over $ms ms"
    export function tweenSpriteOpac(sprite: Sprite, a: number, b: number, ms: number): void { }
    /** Pulse Sprite Size */ //% block="pulse $sprite size by $factor over $ms ms"
    export function pulseSprite(sprite: Sprite, factor: number, ms: number): void { }
    /** Shake Sprite */ //% block="shake $sprite intensity $amp over $ms ms"
    export function shakeSprite(sprite: Sprite, amp: number, ms: number): void { }
    /** Flash Sprite Color */ //% block="flash $sprite color $color over $ms ms"
    export function flashSprite(sprite: Sprite, color: number, ms: number): void { }

    // UI TWEENS (Simulated via overlay)
    /** Tween UI Text X */ //% block="tween UI Text $id X $a to $b ms $ms"
    export function tweenUIX(id: string, a: number, b: number, ms: number): void { }
    /** Tween UI Text Y */ //% block="tween UI Text $id Y $a to $b ms $ms"
    export function tweenUIY(id: string, a: number, b: number, ms: number): void { }
    /** Tween UI Opacity */ //% block="tween UI $id Opacity $a to $b ms $ms"
    export function tweenUIOpac(id: string, a: number, b: number, ms: number): void { }
    /** Tween UI Scale */ //% block="tween UI $id Scale $a to $b ms $ms"
    export function tweenUIScale(id: string, a: number, b: number, ms: number): void { }
    /** Slide in UI Panel */ //% block="slide in UI Panel $id from $dir ms $ms"
    export function slideInUI(id: string, dir: number, ms: number): void { }
    /** Slide out UI Panel */ //% block="slide out UI Panel $id to $dir ms $ms"
    export function slideOutUI(id: string, dir: number, ms: number): void { }
    /** Fade in UI Panel */ //% block="fade in UI Panel $id ms $ms"
    export function fadeInUI(id: string, ms: number): void { }
    /** Fade out UI Panel */ //% block="fade out UI Panel $id ms $ms"
    export function fadeOutUI(id: string, ms: number): void { }
    /** Spin UI Element */ //% block="spin UI $id by $deg degrees ms $ms"
    export function spinUI(id: string, deg: number, ms: number): void { }
    /** Bounce UI Element */ //% block="bounce UI $id height $h ms $ms"
    export function bounceUI(id: string, h: number, ms: number): void { }

    // CAMERA TWEENS
    /** Tween Camera X */ //% block="tween Camera X from $a to $b ms $ms"
    export function tweenCamX(a: number, b: number, ms: number): void { }
    /** Tween Camera Y */ //% block="tween Camera Y from $a to $b ms $ms"
    export function tweenCamY(a: number, b: number, ms: number): void { }
    /** Tween Camera Zoom */ //% block="tween Camera Zoom $a to $b ms $ms"
    export function tweenCamZoom(a: number, b: number, ms: number): void { }
    /** Tween Camera Rotation */ //% block="tween Camera Rotation $a to $b ms $ms"
    export function tweenCamRot(a: number, b: number, ms: number): void { }
    /** Pan Camera to Sprite Smoothly */ //% block="pan camera to $sprite over $ms ms"
    export function panCamToSprite(sprite: Sprite, ms: number): void { }

    // EASING FUNCTIONS
    /** Set Tween Easing Linear */ //% block="set easing Linear"
    export function easeLinear(): void { }
    /** Set Tween Easing Quad */ //% block="set easing Quad In/Out"
    export function easeQuad(): void { }
    /** Set Tween Easing Cubic */ //% block="set easing Cubic In/Out"
    export function easeCubic(): void { }
    /** Set Tween Easing Bounce */ //% block="set easing Bounce"
    export function easeBounce(): void { }
    /** Set Tween Easing Elastic */ //% block="set easing Elastic"
    export function easeElastic(): void { }

    // KEYFRAMES & SEQUENCES
    /** Create Animation Sequence */ //% block="create animation sequence $name"
    export function createSeq(name: string): void { }
    /** Add Sprite Frame to Sequence */ //% block="add frame $img to sequence $name"
    export function addFrame(name: string, img: Image): void { }
    /** Add UI Frame to Sequence */ //% block="add UI state to sequence $name"
    export function addUIFrame(name: string): void { }
    /** Play Sequence on Sprite */ //% block="play sequence $name on $sprite fps $fps"
    export function playSeq(name: string, sprite: Sprite, fps: number): void { }
    /** Play Sequence on UI */ //% block="play sequence $name on UI $id fps $fps"
    export function playUISeq(name: string, id: string, fps: number): void { }

    // PLAYBACK CONTROLS
    /** Pause Animation */ //% block="pause animation on $sprite"
    export function pauseAnim(sprite: Sprite): void { }
    /** Resume Animation */ //% block="resume animation on $sprite"
    export function resumeAnim(sprite: Sprite): void { }
    /** Stop All Animations */ //% block="stop all animations on $sprite"
    export function stopAnim(sprite: Sprite): void { }
    /** Reverse Animation */ //% block="reverse animation on $sprite"
    export function reverseAnim(sprite: Sprite): void { }
    /** Loop Animation */ //% block="set animation loop $on for $sprite"
    export function loopAnim(sprite: Sprite, on: boolean): void { }

    // TILE ANIMATIONS
    /** Animate Tile Map globally */ //% block="animate all tiles $from to $to fps $fps"
    export function animTileGlobal(from: Image, to: Image, fps: number): void { }
    /** Pulse Tile Map Color */ //% block="pulse tilemap color $c1 to $c2"
    export function pulseTilemap(c1: number, c2: number): void { }
    /** Wave Effect on Tilemap */ //% block="apply wave FX to tilemap speed $s amp $a"
    export function waveTilemap(s: number, a: number): void { }
    /** Glitch Effect on Tilemap */ //% block="apply glitch FX to tilemap"
    export function glitchTilemap(): void { }
    /** Fade Tilemap Opacity */ //% block="fade tilemap opacity $a to $b ms $ms"
    export function fadeTilemap(a: number, b: number, ms: number): void { }

    // CALLBACKS
    /** On Animation Complete */ //% block="on animation complete for $sprite"
    export function onAnimComplete(sprite: Sprite): boolean { return false; }
    /** On UI Tween Complete */ //% block="on UI $id tween complete"
    export function onUITweenComplete(id: string): boolean { return false; }
    /** Wait for Animation */ //% block="pause code until $sprite animation finishes"
    export function waitForAnim(sprite: Sprite): void { }
    /** Sync Animations */ //% block="sync animation of $s1 to $s2"
    export function syncAnim(s1: Sprite, s2: Sprite): void { }
    /** Destroy on Complete */ //% block="destroy $sprite when animation ends"
    export function destroyOnEnd(sprite: Sprite): void { }
}
namespace engineTilemaps {
    // GETTERS & SETTERS
    /** Get tile image at Col/Row */ //% block="get tile image at col $c row $r"
    export function getTileImage(c: number, r: number): Image { return image.create(16, 16); }
    /** Set tile image at Col/Row */ //% block="set tile at col $c row $r to $img"
    export function setTileImage(c: number, r: number, img: Image): void { }
    /** Swap all tiles of kind */ //% block="replace all tiles $from with $to"
    export function replaceTiles(from: Image, to: Image): void { }
    /** Get random tile of kind */ //% block="get random location of tile $img"
    export function getRandomTile(img: Image): tiles.Location { return tiles.getTileLocation(0, 0); }
    /** Get all tiles of kind */ //% block="get array of all tiles $img"
    export function getAllTiles(img: Image): tiles.Location[] { return []; }

    // AUTO-TILING
    /** Enable Auto-Tiling */ //% block="enable auto-tiling for $img"
    export function enableAutoTile(img: Image): void { }
    /** Set Corner Tile */ //% block="set auto-tile corner $img"
    export function setAutoCorner(img: Image): void { }
    /** Set Edge Tile */ //% block="set auto-tile edge $img"
    export function setAutoEdge(img: Image): void { }
    /** Set Inner Tile */ //% block="set auto-tile inner $img"
    export function setAutoInner(img: Image): void { }
    /** Refresh Auto-Tiles */ //% block="refresh auto-tiling logic"
    export function refreshAutoTile(): void { }

    // DYNAMIC COLLISIONS
    /** Set tile wall on/off */ //% block="set wall at col $c row $r to $on"
    export function setWallAt(c: number, r: number, on: boolean): void { }
    /** Set all tiles to wall */ //% block="set all $img as walls $on"
    export function setAllWalls(img: Image, on: boolean): void { }
    /** Is location a wall? */ //% block="is col $c row $r a wall?"
    export function isWall(c: number, r: number): boolean { return false; }
    /** Create invisible wall */ //% block="create invisible wall col $c row $r"
    export function invisWall(c: number, r: number): void { }
    /** Remove all invisible walls */ //% block="clear all invisible walls"
    export function clearInvisWalls(): void { }

    // PATHFINDING ON TILES
    /** A* Pathfind Sprite */ //% block="pathfind $sprite to col $c row $r speed $v"
    export function pathfindTo(sprite: Sprite, c: number, r: number, v: number): void { }
    /** Stop Pathfinding */ //% block="stop pathfinding for $sprite"
    export function stopPathfind(sprite: Sprite): void { }
    /** Generate NavMesh */ //% block="generate tilemap navigation mesh"
    export function genNavMesh(): void { }
    /** Check Path Exists */ //% block="path exists from $sC $sR to $eC $eR"
    export function pathExists(sc: number, sr: number, ec: number, er: number): boolean { return true; }
    /** Set tile traversal cost */ //% block="set tile $img walk cost to $cost"
    export function setWalkCost(img: Image, cost: number): void { }

    // DESTRUCTIBLE TERRAIN
    /** Mine tile */ //% block="mine tile at col $c row $r power $p"
    export function mineTile(c: number, r: number, p: number): void { }
    /** Set tile HP */ //% block="set tile $img durability to $hp"
    export function setTileHP(img: Image, hp: number): void { }
    /** Explode terrain */ //% block="explode terrain at col $c row $r radius $rad"
    export function explodeTerrain(c: number, r: number, rad: number): void { }
    /** Regenerate terrain */ //% block="regenerate destroyed terrain"
    export function regenTerrain(): void { }
    /** On tile destroyed */ //% block="on tile $img destroyed"
    export function onTileDestroyed(img: Image): boolean { return false; }

    // PROCEDURAL MAPS
    /** Perlin Noise Map */ //% block="generate perlin noise map w $w h $h"
    export function genPerlin(w: number, h: number): void { }
    /** Cellular Automata Map */ //% block="generate cellular cave w $w h $h"
    export function genCellular(w: number, h: number): void { }
    /** BSP Dungeon */ //% block="generate BSP dungeon rooms $rooms"
    export function genBSP(rooms: number): void { }
    /** Set Biome */ //% block="set procedural biome $biome"
    export function setBiome(biome: string): void { }
    /** Randomize palette */ //% block="randomize tilemap color palette"
    export function randPalette(): void { }

    // TILE EFFECTS
    /** Spawn particle on tile */ //% block="spawn $fx on tile col $c row $r"
    export function tileParticle(fx: number, c: number, r: number): void { }
    /** Tile glow */ //% block="make tile $img glow $color"
    export function tileGlow(img: Image, color: number): void { }
    /** Sink in liquid */ //% block="make tile $img act as liquid drag $d"
    export function tileLiquid(img: Image, d: number): void { }
    /** Slippery ice */ //% block="make tile $img act as ice friction $f"
    export function tileIce(img: Image, f: number): void { }
    /** Bouncy tile */ //% block="make tile $img bouncy rebound $r"
    export function tileBounce(img: Image, r: number): void { }

    // CAMERA & SCROLLING
    /** Parallax Background */ //% block="set parallax bg $img speed $s"
    export function setParallax(img: Image, s: number): void { }
    /** Parallax Foreground */ //% block="set parallax fg $img speed $s"
    export function setParallaxFG(img: Image, s: number): void { }
    /** Wrap Tilemap X */ //% block="wrap tilemap horizontally $on"
    export function wrapX(on: boolean): void { }
    /** Wrap Tilemap Y */ //% block="wrap tilemap vertically $on"
    export function wrapY(on: boolean): void { }
    /** Endless runner mode */ //% block="enable endless chunk generation $on"
    export function endlessMode(on: boolean): void { }

    // CHUNKS & MEMORY
    /** Load map chunk */ //% block="load chunk X $x Y $y"
    export function loadChunk(x: number, y: number): void { }
    /** Unload map chunk */ //% block="unload chunk X $x Y $y"
    export function unloadChunk(x: number, y: number): void { }
    /** Save map state */ //% block="save tilemap edits to memory"
    export function saveMapState(): void { }
    /** Load map state */ //% block="load tilemap edits from memory"
    export function loadMapState(): void { }
    /** Clear memory */ //% block="wipe tilemap memory cache"
    export function wipeMapCache(): void { }
}
namespace engineExport {
    // TRIGGER BUILDS
    /** Build APK */ //% block="trigger cloud build: Android APK"
    export function buildAPK(): void { }
    /** Build EXE */ //% block="trigger cloud build: Windows EXE"
    export function buildEXE(): void { }
    /** Build HTML5 */ //% block="trigger cloud build: Web HTML5"
    export function buildHTML5(): void { }
    /** Build IPA */ //% block="trigger cloud build: iOS IPA"
    export function buildIPA(): void { }
    /** Build Linux App */ //% block="trigger cloud build: Linux AppImage"
    export function buildLinux(): void { }
    /** Cancel Build */ //% block="cancel current build process"
    export function cancelBuild(): void { }
    /** Get Build Status */ //% block="get build status"
    export function getBuildStatus(): string { return "Ready"; }
    /** Download Link */ //% block="get final download URL"
    export function getURL(): string { return "http://"; }
    /** Generate QR Code */ //% block="display QR code for mobile download"
    export function showQR(): void { }
    /** Auto-Download */ //% block="auto-download to PC when finished $on"
    export function autoDownload(on: boolean): void { }

    // APP METADATA
    /** Set App Name */ //% block="set App Name to $name"
    export function setAppName(name: string): void { }
    /** Set Package Name */ //% block="set Package ID to $id (ex: com.my.game)"
    export function setPackageId(id: string): void { }
    /** Set Version */ //% block="set App Version to $v"
    export function setVersion(v: string): void { }
    /** Set Author Name */ //% block="set Developer Name to $auth"
    export function setAuthor(auth: string): void { }
    /** Set Description */ //% block="set App Description $desc"
    export function setDesc(desc: string): void { }
    /** Set Engine Version */ //% block="bind to Engine Version $v"
    export function setEngineV(v: string): void { }
    /** Set Content Rating */ //% block="set Age Rating to $r"
    export function setRating(r: string): void { }
    /** Enable DRM */ //% block="enable Anti-Piracy DRM $on"
    export function enableDRM(on: boolean): void { }
    /** Set License */ //% block="set Open Source License $lic"
    export function setLicense(lic: string): void { }
    /** Add Credits */ //% block="append Credits string $c"
    export function addCredits(c: string): void { }

    // GRAPHICS & ICONS
    /** Set App Icon (16x16) */ //% block="set App Icon 16x16 $img"
    export function setIcon16(img: Image): void { }
    /** Set App Icon (32x32) */ //% block="set App Icon 32x32 $img"
    export function setIcon32(img: Image): void { }
    /** Set Splash Screen */ //% block="set Splash Screen Image $img"
    export function setSplash(img: Image): void { }
    /** Set Splash Duration */ //% block="set Splash Screen Time $ms ms"
    export function setSplashTime(ms: number): void { }
    /** Set Loading Spinner */ //% block="show loading spinner on boot $on"
    export function setSpinner(on: boolean): void { }
    /** Set Window Title */ //% block="set PC Window Title $t"
    export function setWinTitle(t: string): void { }
    /** Set Window Icon */ //% block="set PC Window Icon $img"
    export function setWinIcon(img: Image): void { }
    /** Frameless Window */ //% block="borderless PC window mode $on"
    export function framelessWin(on: boolean): void { }
    /** Keep Screen On */ //% block="prevent mobile screen sleep $on"
    export function keepAwake(on: boolean): void { }
    /** Hide Status Bar */ //% block="hide mobile status bar (fullscreen) $on"
    export function hideStatusBar(on: boolean): void { }

    // PERMISSIONS
    /** Request Network */ //% block="require Internet Permission $on"
    export function permNetwork(on: boolean): void { }
    /** Request Storage */ //% block="require Save File Permission $on"
    export function permStorage(on: boolean): void { }
    /** Request Vibrate */ //% block="require Haptic Vibration Permission $on"
    export function permVibrate(on: boolean): void { }
    /** Request Gamepad */ //% block="require Bluetooth Controller Permission $on"
    export function permGamepad(on: boolean): void { }
    /** Request Audio */ //% block="require Audio Output Permission $on"
    export function permAudio(on: boolean): void { }
    /** Check Permission */ //% block="has permission $p"
    export function hasPerm(p: string): boolean { return true; }
    /** Prompt Permission */ //% block="prompt user for permission $p"
    export function promptPerm(p: string): void { }
    /** Handle Denied */ //% block="on permission denied $p"
    export function onPermDenied(p: string): boolean { return false; }
    /** Privacy Policy URL */ //% block="set Privacy Policy Link $url"
    export function setPrivacy(url: string): void { }
    /** Terms of Service */ //% block="set TOS Link $url"
    export function setTOS(url: string): void { }

    // PLATFORM SETTINGS
    /** Target FPS */ //% block="set native target FPS $fps"
    export function setTargetFPS(fps: number): void { }
    /** Orientation */ //% block="lock mobile orientation $o"
    export function lockOrientation(o: string): void { }
    /** V-Sync */ //% block="enable PC V-Sync $on"
    export function enableVSync(on: boolean): void { }
    /** Anti-Aliasing */ //% block="enable MSAA anti-aliasing $on"
    export function enableMSAA(on: boolean): void { }
    /** Hardware Accel */ //% block="force GPU acceleration $on"
    export function forceGPU(on: boolean): void { }
    /** Multi-threading */ //% block="enable WebWorker multithreading $on"
    export function enableWorkers(on: boolean): void { }
    /** Exit App */ //% block="force close application"
    export function forceExit(): void { }
    /** Keystore Alias */ //% block="set APK Keystore Alias $a"
    export function setKeystore(a: string): void { }
    /** Keystore Pass */ //% block="set APK Keystore Pass $p"
    export function setKeyPass(p: string): void { }
    /** Is Native App? */ //% block="is running as native app"
    export function isNative(): boolean { return false; }
}
namespace engineSynth {
    // SYNTHESIZERS
    /** Set Synth Waveform */ //% block="set synth 1 waveform to $wave"
    export function setWaveform(wave: string): void { }
    /** Set Synth Frequency */ //% block="set synth 1 frequency to $hz Hz"
    export function setFreq(hz: number): void { }
    /** Set Synth Volume */ //% block="set synth 1 volume to $v %"
    export function setSynthVol(v: number): void { }
    /** Set Synth Pan */ //% block="set synth 1 panning to $pan (-1 to 1)"
    export function setSynthPan(pan: number): void { }
    /** Start Synth */ //% block="start synth 1 continuous tone"
    export function startSynth(): void { }
    /** Stop Synth */ //% block="stop synth 1 tone"
    export function stopSynth(): void { }
    /** Play Note Duration */ //% block="play synth 1 note $note for $ms ms"
    export function playNoteDur(note: string, ms: number): void { }
    /** Glide Frequency */ //% block="glide synth 1 from $hz1 to $hz2 ms $ms"
    export function glideFreq(hz1: number, hz2: number, ms: number): void { }
    /** Detune */ //% block="detune synth 1 by $cents cents"
    export function detuneSynth(cents: number): void { }
    /** LFO Pitch */ //% block="apply LFO to pitch speed $s depth $d"
    export function lfoPitch(s: number, d: number): void { }

    // ENVELOPES (ADSR)
    /** Set Attack */ //% block="set ADSR attack to $ms ms"
    export function setAttack(ms: number): void { }
    /** Set Decay */ //% block="set ADSR decay to $ms ms"
    export function setDecay(ms: number): void { }
    /** Set Sustain */ //% block="set ADSR sustain level $lvl %"
    export function setSustain(lvl: number): void { }
    /** Set Release */ //% block="set ADSR release to $ms ms"
    export function setRelease(ms: number): void { }
    /** Trigger ADSR */ //% block="trigger ADSR envelope"
    export function triggerEnv(): void { }
    /** Release ADSR */ //% block="release ADSR envelope"
    export function releaseEnv(): void { }
    /** Bypass ADSR */ //% block="bypass envelope (drone mode) $on"
    export function bypassEnv(on: boolean): void { }
    /** Envelope to Filter */ //% block="route envelope to filter cutoff $amt"
    export function envToFilter(amt: number): void { }
    /** Envelope to Pitch */ //% block="route envelope to pitch $amt"
    export function envToPitch(amt: number): void { }
    /** Reset ADSR */ //% block="reset ADSR to defaults"
    export function resetEnv(): void { }

    // FILTERS & FX
    /** Enable Lowpass */ //% block="enable lowpass filter cutoff $hz"
    export function enableLPF(hz: number): void { }
    /** Enable Highpass */ //% block="enable highpass filter cutoff $hz"
    export function enableHPF(hz: number): void { }
    /** Enable Bandpass */ //% block="enable bandpass filter center $hz"
    export function enableBPF(hz: number): void { }
    /** Set Filter Resonance */ //% block="set filter resonance (Q) $q"
    export function setResonance(q: number): void { }
    /** Add Delay */ //% block="add echo delay time $ms feedback $fb"
    export function addDelay(ms: number, fb: number): void { }
    /** Add Reverb */ //% block="add hall reverb room size $s"
    export function addReverb(s: number): void { }
    /** Add Distortion */ //% block="add fuzz distortion drive $d"
    export function addDistortion(d: number): void { }
    /** Add Chorus */ //% block="add chorus effect rate $r depth $d"
    export function addChorus(r: number, d: number): void { }
    /** Bitcrusher */ //% block="bitcrush audio to $bits bits"
    export function bitcrush(bits: number): void { }
    /** Clear FX */ //% block="clear all audio effects"
    export function clearFX(): void { }

    // MUSIC THEORY & CHORDS
    /** Play Major Chord */ //% block="play major chord root $note ms $ms"
    export function playMajor(note: string, ms: number): void { }
    /** Play Minor Chord */ //% block="play minor chord root $note ms $ms"
    export function playMinor(note: string, ms: number): void { }
    /** Play Power Chord */ //% block="play power chord root $note ms $ms"
    export function playPower(note: string, ms: number): void { }
    /** Play Arpeggio */ //% block="arpeggiate chord $chord speed $ms"
    export function playArp(chord: string, ms: number): void { }
    /** Set Key Scale */ //% block="set global scale to $key $scale"
    export function setScale(key: string, scale: string): void { }
    /** Quantize Note */ //% block="snap $note to current scale"
    export function snapToScale(note: string): string { return note; }
    /** Transpose */ //% block="transpose global pitch by $semitones steps"
    export function transpose(semitones: number): void { }
    /** Get Frequency */ //% block="get frequency of note $note"
    export function noteToFreq(note: string): number { return 440; }
    /** Generate Bassline */ //% block="auto-generate bassline in key $key"
    export function genBassline(key: string): void { }
    /** Generate Melody */ //% block="auto-generate melody in key $key"
    export function genMelody(key: string): void { }

    // MULTI-TRACK SEQUENCER
    /** Create Track */ //% block="create audio track $id"
    export function createTrack(id: string): void { }
    /** Add Note to Track */ //% block="add $note at step $step to track $id"
    export function addTrackNote(note: string, step: number, id: string): void { }
    /** Set Track Instrument */ //% block="set track $id instrument $inst"
    export function setTrackInst(id: string, inst: string): void { }
    /** Mute Track */ //% block="mute track $id $on"
    export function muteTrack(id: string, on: boolean): void { }
    /** Solo Track */ //% block="solo track $id"
    export function soloTrack(id: string): void { }
    /** Track Volume */ //% block="set track $id volume $v"
    export function trackVol(id: string, v: number): void { }
    /** Clear Track */ //% block="clear notes from track $id"
    export function clearTrack(id: string): void { }
    /** Set BPM */ //% block="set sequencer tempo to $bpm BPM"
    export function setBPM(bpm: number): void { }
    /** Play Sequencer */ //% block="play global sequencer"
    export function playSequencer(): void { }
    /** Stop Sequencer */ //% block="stop global sequencer"
    export function stopSequencer(): void { }
}
namespace engineAI {
    // STATE MACHINE SETUP
    /** Create FSM */ //% block="create state machine for $sprite"
    export function createFSM(sprite: Sprite): void { }
    /** Add State */ //% block="add state $state to $sprite"
    export function addState(state: string, sprite: Sprite): void { }
    /** Set Initial State */ //% block="set $sprite initial state to $state"
    export function setInitState(sprite: Sprite, state: string): void { }
    /** Change State */ //% block="change $sprite state to $state"
    export function changeState(sprite: Sprite, state: string): void { }
    /** Get Current State */ //% block="current state of $sprite"
    export function getState(sprite: Sprite): string { return "idle"; }
    /** On State Enter */ //% block="when $sprite enters state $state"
    export function onEnterState(sprite: Sprite, state: string): boolean { return false; }
    /** On State Update */ //% block="while $sprite is in state $state"
    export function onUpdateState(sprite: Sprite, state: string): boolean { return false; }
    /** On State Exit */ //% block="when $sprite exits state $state"
    export function onExitState(sprite: Sprite, state: string): boolean { return false; }
    /** Check Previous State */ //% block="previous state of $sprite was $state"
    export function wasState(sprite: Sprite, state: string): boolean { return false; }
    /** Force Reset FSM */ //% block="reset state machine for $sprite"
    export function resetFSM(sprite: Sprite): void { }

    // SENSING & PERCEPTION
    /** Has Line of Sight */ //% block="$sprite has line of sight to $target"
    export function hasLOS(sprite: Sprite, target: Sprite): boolean { return false; }
    /** Distance to */ //% block="distance from $s1 to $s2"
    export function getDist(s1: Sprite, s2: Sprite): number { return 0; }
    /** Angle to */ //% block="angle from $s1 to $s2"
    export function getAngle(s1: Sprite, s2: Sprite): number { return 0; }
    /** Can Hear */ //% block="$sprite can hear $target within radius $r"
    export function canHear(sprite: Sprite, target: Sprite, r: number): boolean { return false; }
    /** Field of View */ //% block="$target is in $sprite FOV of $degrees deg"
    export function inFOV(target: Sprite, sprite: Sprite, degrees: number): boolean { return false; }
    /** Get Nearest */ //% block="get nearest sprite of kind $kind to $sprite"
    export function getNearest(kind: number, sprite: Sprite): Sprite { return null; }
    /** Raycast Vision */ //% block="raycast vision from $sprite angle $a dist $d"
    export function raycastVision(sprite: Sprite, a: number, d: number): boolean { return false; }
    /** Add Aggro */ //% block="add $amt aggro to $sprite against $target"
    export function addAggro(amt: number, sprite: Sprite, target: Sprite): void { }
    /** Get Top Aggro */ //% block="get $sprite primary aggro target"
    export function getAggroTarget(sprite: Sprite): Sprite { return null; }
    /** Clear Aggro */ //% block="clear aggro table for $sprite"
    export function clearAggro(sprite: Sprite): void { }

    // STEERING BEHAVIORS
    /** Seek */ //% block="$sprite seeks $target speed $v"
    export function aiSeek(sprite: Sprite, target: Sprite, v: number): void { }
    /** Flee */ //% block="$sprite flees from $target speed $v"
    export function aiFlee(sprite: Sprite, target: Sprite, v: number): void { }
    /** Arrive */ //% block="$sprite arrives at $target gently speed $v"
    export function arrive(sprite: Sprite, target: Sprite, v: number): void { }
    /** Pursue */ //% block="$sprite predicts and pursues $target speed $v"
    export function pursue(sprite: Sprite, target: Sprite, v: number): void { }
    /** Evade */ //% block="$sprite predicts and evades $target speed $v"
    export function evade(sprite: Sprite, target: Sprite, v: number): void { }
    /** Wander */ //% block="$sprite wanders randomly radius $r speed $v"
    export function wander(sprite: Sprite, r: number, v: number): void { }
    /** Patrol Points */ //% block="$sprite patrols array of X/Y points speed $v"
    export function aiPatrolPoints(sprite: Sprite, v: number): void { }
    /** Stop Steering */ //% block="stop all steering for $sprite"
    export function stopSteering(sprite: Sprite): void { }
    /** Set Max Force */ //% block="set $sprite turn rate (max force) to $f"
    export function setMaxForce(sprite: Sprite, f: number): void { }
    /** Avoid Walls */ //% block="enable obstacle avoidance for $sprite $on"
    export function avoidObstacles(sprite: Sprite, on: boolean): void { }

    // FLOCKING (BOIDS)
    /** Enable Flocking */ //% block="add $sprite to flock group $group"
    export function addFlock(sprite: Sprite, group: string): void { }
    /** Set Separation */ //% block="set flock $group separation weight $w"
    export function setSepWeight(group: string, w: number): void { }
    /** Set Alignment */ //% block="set flock $group alignment weight $w"
    export function setAliWeight(group: string, w: number): void { }
    /** Set Cohesion */ //% block="set flock $group cohesion weight $w"
    export function setCohWeight(group: string, w: number): void { }
    /** Flocking Radius */ //% block="set flock $group neighbor radius $r"
    export function setFlockRadius(group: string, r: number): void { }
    /** Disperse Flock */ //% block="scatter flock $group"
    export function scatterFlock(group: string): void { }
    /** Flock Target */ //% block="make flock $group swarm $target"
    export function swarmTarget(group: string, target: Sprite): void { }
    /** Remove from Flock */ //% block="remove $sprite from flock"
    export function removeFlock(sprite: Sprite): void { }
    /** Flocking Speed */ //% block="set flock $group max speed $v"
    export function setFlockSpeed(group: string, v: number): void { }
    /** Count Flock */ //% block="get number of boids in flock $group"
    export function countFlock(group: string): number { return 0; }

    // COMBAT AI
    /** Melee Attack */ //% block="$sprite attempts melee on $target range $r damage $d"
    export function aiMelee(sprite: Sprite, target: Sprite, r: number, d: number): void { }
    /** Ranged Attack */ //% block="$sprite shoots $proj at $target speed $v"
    export function aiShoot(sprite: Sprite, proj: Sprite, target: Sprite, v: number): void { }
    /** Strafe */ //% block="$sprite strafes around $target dist $d speed $v"
    export function strafe(sprite: Sprite, target: Sprite, d: number, v: number): void { }
    /** Take Cover */ //% block="$sprite hides behind nearest wall from $target"
    export function takeCover(sprite: Sprite, target: Sprite): void { }
    /** Is Flanked */ //% block="$sprite is being flanked by $target"
    export function isFlanked(sprite: Sprite, target: Sprite): boolean { return false; }
    /** Set Attack Cooldown */ //% block="set $sprite attack cooldown to $ms ms"
    export function setCooldown(sprite: Sprite, ms: number): void { }
    /** Is Cooldown Ready */ //% block="$sprite attack is ready"
    export function isReady(sprite: Sprite): boolean { return true; }
    /** Alert Allies */ //% block="$sprite alerts allies in radius $r to $target"
    export function alertAllies(sprite: Sprite, r: number, target: Sprite): void { }
    /** Predict Aim */ //% block="calculate lead aim vector from $s1 to $s2 speed $v"
    export function predictAim(s1: Sprite, s2: Sprite, v: number): number { return 0; }
    /** Guard Position */ //% block="$sprite guards X $x Y $y radius $r"
    export function guardPos(sprite: Sprite, x: number, y: number, r: number): void { }
}
namespace engine3D {
    // ENGINE SETUP
    /** Init 3D Engine */ //% block="initialize 3D raycaster resolution $res"
    export function init3D(res: number): void { }
    /** Draw 3D Frame */ //% block="render 3D view to screen"
    export function render3D(): void { }
    /** Set FOV */ //% block="set 3D field of view to $fov degrees"
    export function setCameraFOV(fov: number): void { }
    /** Set Render Distance */ //% block="set 3D fog/render distance to $dist"
    export function setRenderDist(dist: number): void { }
    /** Toggle Minimap */ //% block="show 2D minimap overlay $on"
    export function showMinimap(on: boolean): void { }
    /** Set Minimap Scale */ //% block="set minimap scale to $s"
    export function setMinimapScale(s: number): void { }
    /** Toggle FPS */ //% block="show 3D engine stats $on"
    export function showStats3D(on: boolean): void { }
    /** Stop 3D Mode */ //% block="disable 3D and return to 2D"
    export function disable3D(): void { }
    /** Set Screen Shading */ //% block="enable distance shading (fog) $on"
    export function enableFog(on: boolean): void { }
    /** Set Fog Color */ //% block="set 3D fog color $c"
    export function setFogColor(c: number): void { }

    // CAMERA & PLAYER
    /** Set Player Pos */ //% block="set 3D camera X $x Y $y"
    export function setCamPos(x: number, y: number): void { }
    /** Set Player Angle */ //% block="set 3D camera angle $a degrees"
    export function setCamAngle(a: number): void { }
    /** Move Forward */ //% block="move 3D camera forward speed $v"
    export function moveForward(v: number): void { }
    /** Move Backward */ //% block="move 3D camera backward speed $v"
    export function moveBackward(v: number): void { }
    /** Strafe Left */ //% block="strafe 3D camera left speed $v"
    export function strafeLeft(v: number): void { }
    /** Strafe Right */ //% block="strafe 3D camera right speed $v"
    export function strafeRight(v: number): void { }
    /** Turn Left */ //% block="rotate 3D camera left speed $s"
    export function turnLeft(s: number): void { }
    /** Turn Right */ //% block="rotate 3D camera right speed $s"
    export function turnRight(s: number): void { }
    /** Set View Pitch */ //% block="set camera pitch (look up/down) to $p"
    export function setPitch(p: number): void { }
    /** Camera Bobbing */ //% block="enable 3D view bobbing $on"
    export function viewBob(on: boolean): void { }

    // WORLD & TEXTURES
    /** Load 3D Map */ //% block="load 3D map from 2D tilemap"
    export function load3DMap(): void { }
    /** Set Wall Texture */ //% block="map 2D tile $tile to 3D wall texture $img"
    export function setWallTex(tile: Image, img: Image): void { }
    /** Set Ceiling Color */ //% block="set 3D ceiling color $c"
    export function setCeilingColor(c: number): void { }
    /** Set Floor Color */ //% block="set 3D floor color $c"
    export function setFloorColor(c: number): void { }
    /** Textured Floor */ //% block="enable Mode7 textured floor $on"
    export function texturedFloor(on: boolean): void { }
    /** Skybox */ //% block="set 3D skybox image $img"
    export function setSkybox(img: Image): void { }
    /** Wall Height */ //% block="set global wall height multiplier $m"
    export function setWallHeight(m: number): void { }
    /** Animated Texture */ //% block="animate 3D wall texture $img1 to $img2 fps $fps"
    export function animateWallTex(img1: Image, img2: Image, fps: number): void { }
    /** Transparent Walls */ //% block="make tile $tile render glass/transparent"
    export function setGlass(tile: Image): void { }
    /** Thin Walls */ //% block="make tile $tile render as thin fence"
    export function setFence(tile: Image): void { }

    // 3D SPRITES (BILLBOARDS)
    /** Spawn 3D Sprite */ //% block="spawn 3D sprite $img at X $x Y $y"
    export function spawn3DSprite(img: Image, x: number, y: number): void { }
    /** Move 3D Sprite */ //% block="move 3D sprite $img to X $x Y $y"
    export function move3DSprite(img: Image, x: number, y: number): void { }
    /** Face Camera */ //% block="force 3D sprite $img to always face camera"
    export function faceCamera(img: Image): void { }
    /** Scale 3D Sprite */ //% block="set 3D sprite $img scale $s"
    export function scale3DSprite(img: Image, s: number): void { }
    /** Sprite Z-Offset */ //% block="set 3D sprite $img hover height $z"
    export function setSpriteZ(img: Image, z: number): void { }
    /** Destroy 3D Sprite */ //% block="destroy 3D sprite $img"
    export function destroy3DSprite(img: Image): void { }
    /** Billboard Anim */ //% block="play animation $frames on 3D sprite $img fps $fps"
    export function anim3DSprite(frames: Image[], img: Image, fps: number): void { }
    /** Sprite Distance */ //% block="distance from camera to 3D sprite $img"
    export function distTo3DSprite(img: Image): number { return 0; }
    /** Hide 3D Sprite */ //% block="hide 3D sprite $img $on"
    export function hide3DSprite(img: Image, on: boolean): void { }
    /** Clear 3D Sprites */ //% block="clear all 3D sprites"
    export function clear3DSprites(): void { }

    // VECTORS & RAY MATH
    /** Cross Product */ //% block="cross product of V1(x$x1,y$y1) V2(x$x2,y$y2)"
    export function crossProduct(x1: number, y1: number, x2: number, y2: number): number { return 0; }
    /** Dot Product */ //% block="dot product of V1(x$x1,y$y1) V2(x$x2,y$y2)"
    export function dotProduct(x1: number, y1: number, x2: number, y2: number): number { return 0; }
    /** Normalize */ //% block="normalize vector X $x Y $y"
    export function normalize(x: number, y: number): void { }
    /** Cast Single Ray */ //% block="cast ray from X $x Y $y angle $a"
    export function castRay(x: number, y: number, a: number): number { return 0; }
    /** Get Ray Hit X */ //% block="get last ray hit X pos"
    export function hitX(): number { return 0; }
    /** Get Ray Hit Y */ //% block="get last ray hit Y pos"
    export function hitY(): number { return 0; }
    /** Get Ray Hit Tile */ //% block="get last ray hit tile image"
    export function hitTile(): Image { return image.create(1, 1); }
    /** Reflect Vector */ //% block="reflect vector X $x Y $y off normal X $nx Y $ny"
    export function reflectVec(x: number, y: number, nx: number, ny: number): void { }
    /** Rotate Vector */ //% block="rotate vector X $x Y $y by $deg degrees"
    export function rotateVec(x: number, y: number, deg: number): void { }
    /** Distance 3D */ //% block="3D distance X1 $x1 Y1 $y1 Z1 $z1 to X2 $x2 Y2 $y2 Z2 $z2"
    export function dist3D(x1: number, y1: number, z1: number, x2: number, y2: number, z2: number): number { return 0; }
}
namespace engineRigidPhysics {
    /** Add rigid body */ //% blockId=rigid_physics_add_body block="add rigid body to $sprite mass $m" icon="\uf135"
    export function addRigidBody(sprite: Sprite, m: number): void { }
    /** Set gravity */ //% blockId=rigid_physics_set_gravity block="set rigid gravity X $x Y $y" icon="\uf135"
    export function setGravity(x: number, y: number): void { }
    /** Apply force */ //% blockId=rigid_physics_apply_force block="apply rigid force X $x Y $y to $sprite" icon="\uf135"
    export function applyForce(sprite: Sprite, x: number, y: number): void { }
    /** Apply impulse */ //% blockId=rigid_physics_apply_impulse block="apply sudden impulse X $x Y $y to $sprite" icon="\uf135"
    export function applyImpulse(sprite: Sprite, x: number, y: number): void { }
    /** Set friction */ //% blockId=rigid_physics_set_friction block="set $sprite rigid friction to $f" icon="\uf135"
    export function setFriction(sprite: Sprite, f: number): void { }
}
namespace engineUI {
    /** Create Canvas */ //% block="initialize UI canvas"
    export function initCanvas(): void { }
    /** Draw Button */ //% block="draw UI button $text at X $x Y $y"
    export function drawButton(text: string, x: number, y: number): void { }
    /** Draw Slider */ //% block="draw UI slider $val at X $x Y $y"
    export function drawSlider(val: number, x: number, y: number): void { }
    /** Draw Checkbox */ //% block="draw UI checkbox $checked at X $x Y $y"
    export function drawCheckbox(checked: boolean, x: number, y: number): void { }
    /** Progress Bar */ //% block="draw progress bar $percent % at X $x Y $y"
    export function drawProgress(percent: number, x: number, y: number): void { }
}
namespace engineCutscene {
    /** Start Cutscene */ //% block="start cinematic cutscene mode"
    export function startCutscene(): void { }
    /** End Cutscene */ //% block="end cinematic cutscene mode"
    export function endCutscene(): void { }
    /** Pan Camera */ //% block="pan camera to $x $y over $ms ms"
    export function panCam(x: number, y: number, ms: number): void { }
    /** Wait */ //% block="wait $ms ms before next action"
    export function wait(ms: number): void { }
    /** Letterbox */ //% block="show cinematic letterbox black bars $on"
    export function letterbox(on: boolean): void { }
}
namespace engineAchievements {
    /** Unlock */ //% block="unlock achievement $id"
    export function unlock(id: string): void { }
    /** Show Toast */ //% block="show achievement toast UI for $title"
    export function showToast(title: string): void { }
    /** Get Points */ //% block="get total gamerscore points"
    export function getPoints(): number { return 0; }
    /** Reset All */ //% block="lock all achievements"
    export function resetAll(): void { }
    /** Check Unlock */ //% block="is achievement $id unlocked?"
    export function isUnlocked(id: string): boolean { return false; }
}
namespace engineLang {
    /** Set Language */ //% block="set game language to $lang"
    export function setLang(lang: string): void { }
    /** Add String */ //% block="add translation key $key text $text to $lang"
    export function addTranslation(lang: string, key: string, text: string): void { }
    /** Get Text */ //% block="get translated text for $key"
    export function getText(key: string): string { return key; }
    /** Current Lang */ //% block="get current language code"
    export function getLang(): string { return "en"; }
    /** Format */ //% block="format $key with variable $val"
    export function formatText(key: string, val: string): string { return key; }
}
namespace engineWeather {
    /** Set Weather */ //% block="set weather type to $type (rain, snow, ash)"
    export function setWeather(type: string): void { }
    /** Set Wind */ //% block="set wind speed X $x Y $y"
    export function setWind(x: number, y: number): void { }
    /** Set Temp */ //% block="set world temperature to $temp degrees"
    export function setTemp(temp: number): void { }
    /** Lightning */ //% block="strike random lightning"
    export function strikeLightning(): void { }
    /** Stop Weather */ //% block="clear all active weather"
    export function stopWeather(): void { }
}
namespace engineSave {
    /** Save Number */ //% block="save number $num to slot $slot"
    export function saveNum(slot: string, num: number): void { }
    /** Load Number */ //% block="load number from slot $slot"
    export function loadNum(slot: string): number { return 0; }
    /** Save String */ //% block="save string $str to slot $slot"
    export function saveStr(slot: string, str: string): void { }
    /** Load String */ //% block="load string from slot $slot"
    export function loadStr(slot: string): string { return ""; }
    /** Delete Slot */ //% block="delete save slot $slot"
    export function deleteSlot(slot: string): void { }
}
namespace engineConsole {
    /** Show Console */ //% block="show debug console overlay $on"
    export function showConsole(on: boolean): void { }
    /** Log Info */ //% block="log info $msg"
    export function logInfo(msg: string): void { }
    /** Log Warning */ //% block="log warning $msg"
    export function logWarn(msg: string): void { }
    /** Log Error */ //% block="log error $msg"
    export function logError(msg: string): void { }
    /** Clear Console */ //% block="clear console history"
    export function clearConsole(): void { }
}
namespace engineCrafting {
    /** Add Recipe */ //% block="register recipe $result from $mat1 and $mat2"
    export function addRecipe(result: string, mat1: string, mat2: string): void { }
    /** Craft Item */ //% block="attempt to craft $item"
    export function craftItem(item: string): void { }
    /** Has Mats */ //% block="has ingredients for $item"
    export function hasIngredients(item: string): boolean { return false; }
    /** Get Cost */ //% block="get material 1 required for $item"
    export function getMat1(item: string): string { return ""; }
    /** Show Craft UI */ //% block="show crafting menu UI $on"
    export function showCraftUI(on: boolean): void { }
}
namespace engineTime {
    /** Set Time */ //% block="set world time to $hour : $min"
    export function setTime(hour: number, min: number): void { }
    /** Get Hour */ //% block="get current world hour"
    export function getHour(): number { return 12; }
    /** Set Scale */ //% block="set time passing scale to $scale x"
    export function setScale(scale: number): void { }
    /** Is Day */ //% block="is it currently daytime?"
    export function isDay(): boolean { return true; }
    /** Is Night */ //% block="is it currently nighttime?"
    export function isNight(): boolean { return false; }
}
namespace engineEconomy {
    /** Add Coins */ //% block="add $amt coins to wallet"
    export function addCoins(amt: number): void { }
    /** Remove Coins */ //% block="remove $amt coins from wallet"
    export function removeCoins(amt: number): void { }
    /** Get Coins */ //% block="current coin balance"
    export function getCoins(): number { return 0; }
    /** Buy Item */ //% block="buy $item for $cost coins"
    export function buyItem(item: string, cost: number): void { }
    /** Sell Item */ //% block="sell $item for $profit coins"
    export function sellItem(item: string, profit: number): void { }
}
namespace enginePets {
    /** Spawn Pet */ //% block="spawn pet $img named $name"
    export function spawnPet(img: Image, name: string): void { }
    /** Pet Follow */ //% block="make pet $name follow $sprite"
    export function petFollow(name: string, sprite: Sprite): void { }
    /** Feed Pet */ //% block="feed pet $name item $food"
    export function feedPet(name: string, food: string): void { }
    /** Pet Level */ //% block="get pet $name level"
    export function petLevel(name: string): number { return 1; }
    /** Send Pet */ //% block="send pet $name to attack $target"
    export function sendPetAttack(name: string, target: Sprite): void { }
}
namespace engineDialogBranch {
    /** Start Node */ //% block="start conversation node $id"
    export function startNode(id: string): void { }
    /** Add Choice */ //% block="add choice $text jumping to node $nextId"
    export function addChoice(text: string, nextId: string): void { }
    /** On Choice */ //% block="on player selected choice for node $id"
    export function onChoice(id: string): boolean { return false; }
    /** Previous Node */ //% block="get previous dialogue node ID"
    export function prevNode(): string { return ""; }
    /** End Dialog */ //% block="force end branching dialogue"
    export function endDialog(): void { }
}
namespace engineRadar {
    /** Show Radar */ //% block="show radar on screen $on"
    export function showRadar(on: boolean): void { }
    /** Add Blip */ //% block="add radar blip for $sprite color $color"
    export function addBlip(sprite: Sprite, color: number): void { }
    /** Remove Blip */ //% block="remove radar blip for $sprite"
    export function removeBlip(sprite: Sprite): void { }
    /** Radar Zoom */ //% block="set radar zoom level to $zoom"
    export function setZoom(zoom: number): void { }
    /** Radar Scan */ //% block="play radar sweep animation"
    export function radarSweep(): void { }
}
namespace engineFilters {
    /** Sepia */ //% block="apply sepia screen filter $on"
    export function applySepia(on: boolean): void { }
    /** Grayscale */ //% block="apply grayscale screen filter $on"
    export function applyGray(on: boolean): void { }
    /** Invert */ //% block="apply invert colors screen filter $on"
    export function applyInvert(on: boolean): void { }
    /** Contrast */ //% block="set screen contrast to $val"
    export function setContrast(val: number): void { }
    /** Clear Filters */ //% block="clear all screen color filters"
    export function clearFilters(): void { }
}
namespace engineGestures {
    /** On Swipe Up */ //% block="on touch swipe up"
    export function onSwipeUp(): boolean { return false; }
    /** On Swipe Down */ //% block="on touch swipe down"
    export function onSwipeDown(): boolean { return false; }
    /** On Pinch */ //% block="on touch pinch zoom"
    export function onPinch(): boolean { return false; }
    /** Get Touch X */ //% block="get current touch X"
    export function getTouchX(): number { return 0; }
}
namespace engineRigidPhysicsMega {

    // ==========================================
    // 1-10: Basic Body Setup
    // ==========================================

    /** Add rigid body */
    //% group="Basic Setup"
    //% blockId=rp_1 block="add rigid body to $sprite=variables_get(mySprite) mass $m"
    //% m.defl=1
    export function addRigidBody(sprite: Sprite, m: number): void { }

    /** Remove rigid body */
    //% group="Basic Setup"
    //% blockId=rp_2 block="remove rigid body from $sprite=variables_get(mySprite)"
    export function removeRigidBody(sprite: Sprite): void { }

    /** Set mass */
    //% group="Basic Setup"
    //% blockId=rp_3 block="set $sprite=variables_get(mySprite) mass to $m"
    //% m.defl=1
    export function setMass(sprite: Sprite, m: number): void { }

    /** Get mass */
    //% group="Basic Setup"
    //% blockId=rp_4 block="get $sprite=variables_get(mySprite) mass"
    export function getMass(sprite: Sprite): number { return 1; }

    /** Set static */
    //% group="Basic Setup"
    //% blockId=rp_5 block="set $sprite=variables_get(mySprite) immovable/static $isStatic"
    export function setStatic(sprite: Sprite, isStatic: boolean): void { }

    /** Is static */
    //% group="Basic Setup"
    //% blockId=rp_6 block="is $sprite=variables_get(mySprite) static?"
    export function isStatic(sprite: Sprite): boolean { return false; }

    /** Set bouncing */
    //% group="Basic Setup"
    //% blockId=rp_7 block="set $sprite=variables_get(mySprite) bounciness to $b"
    //% b.defl=0.5
    export function setBounciness(sprite: Sprite, b: number): void { }

    /** Get bouncing */
    //% group="Basic Setup"
    //% blockId=rp_8 block="get $sprite=variables_get(mySprite) bounciness"
    export function getBounciness(sprite: Sprite): number { return 0; }

    /** Set friction */
    //% group="Basic Setup"
    //% blockId=rp_9 block="set $sprite=variables_get(mySprite) friction to $f"
    //% f.defl=0.2
    export function setFriction(sprite: Sprite, f: number): void { }

    /** Get friction */
    //% group="Basic Setup"
    //% blockId=rp_10 block="get $sprite=variables_get(mySprite) friction"
    export function getFriction(sprite: Sprite): number { return 0; }


    // ==========================================
    // 11-20: Forces and Impulses
    // ==========================================

    /** Set global gravity */
    //% group="Forces & Impulses"
    //% blockId=rp_11 block="set global gravity X $x Y $y"
    //% x.defl=0 y.defl=300
    export function setGravity(x: number, y: number): void { }

    /** Apply continuous force */
    //% group="Forces & Impulses"
    //% blockId=rp_12 block="apply continuous force X $x Y $y to $sprite=variables_get(mySprite)"
    export function applyForce(sprite: Sprite, x: number, y: number): void { }

    /** Apply sudden impulse */
    //% group="Forces & Impulses"
    //% blockId=rp_13 block="apply sudden impulse X $x Y $y to $sprite=variables_get(mySprite)"
    export function applyImpulse(sprite: Sprite, x: number, y: number): void { }

    /** Clear forces */
    //% group="Forces & Impulses"
    //% blockId=rp_14 block="clear all forces on $sprite=variables_get(mySprite)"
    export function clearForces(sprite: Sprite): void { }

    /** Set velocity directly */
    //% group="Forces & Impulses"
    //% blockId=rp_15 block="set $sprite=variables_get(mySprite) rigid velocity X $x Y $y"
    export function setVelocity(sprite: Sprite, x: number, y: number): void { }

    /** Add velocity */
    //% group="Forces & Impulses"
    //% blockId=rp_16 block="add rigid velocity X $x Y $y to $sprite=variables_get(mySprite)"
    export function addVelocity(sprite: Sprite, x: number, y: number): void { }

    /** Get velocity X */
    //% group="Forces & Impulses"
    //% blockId=rp_17 block="get $sprite=variables_get(mySprite) rigid velocity X"
    export function getVelocityX(sprite: Sprite): number { return 0; }

    /** Get velocity Y */
    //% group="Forces & Impulses"
    //% blockId=rp_18 block="get $sprite=variables_get(mySprite) rigid velocity Y"
    export function getVelocityY(sprite: Sprite): number { return 0; }

    /** Apply torque */
    //% group="Forces & Impulses"
    //% blockId=rp_19 block="apply rotational torque $t to $sprite=variables_get(mySprite)"
    export function applyTorque(sprite: Sprite, t: number): void { }

    /** Apply angular impulse */
    //% group="Forces & Impulses"
    //% blockId=rp_20 block="apply sudden angular impulse $t to $sprite=variables_get(mySprite)"
    export function applyAngularImpulse(sprite: Sprite, t: number): void { }


    // ==========================================
    // 21-30: Rotation & Angular Math
    // ==========================================

    /** Set angular velocity */
    //% group="Rotation & Angular"
    //% blockId=rp_21 block="set $sprite=variables_get(mySprite) angular velocity $v"
    export function setAngularVelocity(sprite: Sprite, v: number): void { }

    /** Get angular velocity */
    //% group="Rotation & Angular"
    //% blockId=rp_22 block="get $sprite=variables_get(mySprite) angular velocity"
    export function getAngularVelocity(sprite: Sprite): number { return 0; }

    /** Lock rotation */
    //% group="Rotation & Angular"
    //% blockId=rp_23 block="lock $sprite=variables_get(mySprite) rotation $lock"
    export function lockRotation(sprite: Sprite, lock: boolean): void { }

    /** Is rotation locked */
    //% group="Rotation & Angular"
    //% blockId=rp_24 block="is $sprite=variables_get(mySprite) rotation locked?"
    export function isRotationLocked(sprite: Sprite): boolean { return false; }

    /** Set center of mass X */
    //% group="Rotation & Angular"
    //% blockId=rp_25 block="set $sprite=variables_get(mySprite) center of mass X offset $x"
    export function setCenterOfMassX(sprite: Sprite, x: number): void { }

    /** Set center of mass Y */
    //% group="Rotation & Angular"
    //% blockId=rp_26 block="set $sprite=variables_get(mySprite) center of mass Y offset $y"
    export function setCenterOfMassY(sprite: Sprite, y: number): void { }

    /** Get center of mass X */
    //% group="Rotation & Angular"
    //% blockId=rp_27 block="get $sprite=variables_get(mySprite) center of mass X"
    export function getCenterOfMassX(sprite: Sprite): number { return 0; }

    /** Get center of mass Y */
    //% group="Rotation & Angular"
    //% blockId=rp_28 block="get $sprite=variables_get(mySprite) center of mass Y"
    export function getCenterOfMassY(sprite: Sprite): number { return 0; }

    /** Apply force at position */
    //% group="Rotation & Angular"
    //% blockId=rp_29 block="apply force X $fx Y $fy at offset X $px Y $py to $sprite=variables_get(mySprite)"
    export function applyForceAtPos(sprite: Sprite, fx: number, fy: number, px: number, py: number): void { }

    /** Apply impulse at position */
    //% group="Rotation & Angular"
    //% blockId=rp_30 block="apply impulse X $fx Y $fy at offset X $px Y $py to $sprite=variables_get(mySprite)"
    export function applyImpulseAtPos(sprite: Sprite, fx: number, fy: number, px: number, py: number): void { }


    // ==========================================
    // 31-40: Collisions & Materials
    // ==========================================

    /** Set physical material */
    //% group="Collisions & Materials"
    //% blockId=rp_31 block="set $sprite=variables_get(mySprite) material to $mat (wood, metal, rubber, ice)"
    //% mat.defl="wood"
    export function setMaterial(sprite: Sprite, mat: string): void { }

    /** Enable collision callbacks */
    //% group="Collisions & Materials"
    //% blockId=rp_32 block="enable advanced collision events for $sprite=variables_get(mySprite)"
    export function enableCollisions(sprite: Sprite): void { }

    /** On body collision enter */
    //% group="Collisions & Materials"
    //% blockId=rp_33 block="on $sprite=variables_get(mySprite) enters collision with $other=variables_get(otherSprite)"
    export function onCollisionEnter(sprite: Sprite, other: Sprite): boolean { return false; }

    /** On body collision exit */
    //% group="Collisions & Materials"
    //% blockId=rp_34 block="on $sprite=variables_get(mySprite) exits collision with $other=variables_get(otherSprite)"
    export function onCollisionExit(sprite: Sprite, other: Sprite): boolean { return false; }

    /** Get impact force */
    //% group="Collisions & Materials"
    //% blockId=rp_35 block="get impact force of last collision"
    export function getImpactForce(): number { return 0; }

    /** Get impact normal X */
    //% group="Collisions & Materials"
    //% blockId=rp_36 block="get impact normal X of last collision"
    export function getImpactNormalX(): number { return 0; }

    /** Get impact normal Y */
    //% group="Collisions & Materials"
    //% blockId=rp_37 block="get impact normal Y of last collision"
    export function getImpactNormalY(): number { return 0; }

    /** Is touching ground */
    //% group="Collisions & Materials"
    //% blockId=rp_38 block="is $sprite=variables_get(mySprite) touching rigid ground?"
    export function isTouchingGround(sprite: Sprite): boolean { return false; }

    /** Is touching ceiling */
    //% group="Collisions & Materials"
    //% blockId=rp_39 block="is $sprite=variables_get(mySprite) touching rigid ceiling?"
    export function isTouchingCeiling(sprite: Sprite): boolean { return false; }

    /** Is touching wall */
    //% group="Collisions & Materials"
    //% blockId=rp_40 block="is $sprite=variables_get(mySprite) touching rigid wall?"
    export function isTouchingWall(sprite: Sprite): boolean { return false; }


    // ==========================================// 41-50: Joints and Constraints
    // ==========================================
    /** Create Distance Joint */
    //% group="Joints & Constraints"
    //% blockId=rp_41 block="create distance joint between $s1=variables_get(mySprite) and $s2=variables_get(otherSprite) dist $d"
    //% d.defl=30
    export function createDistanceJoint(s1: Sprite, s2: Sprite, d: number): void { }
    /** Create Spring Joint */
    //% group="Joints & Constraints"
    //% blockId=rp_42 block="create spring joint between $s1=variables_get(mySprite) and $s2=variables_get(otherSprite) stiffness $k damp $d"
    //% k.defl=10 d.defl=0.5
    export function createSpringJoint(s1: Sprite, s2: Sprite, k: number, d: number): void { }
    /** Create Hinge Joint */
    //% group="Joints & Constraints"
    //% blockId=rp_43 block="create hinge joint on $s1=variables_get(mySprite) at X $x Y $y"
    export function createHingeJoint(s1: Sprite, x: number, y: number): void { }
    /** Create Slider Joint */
    //% group="Joints & Constraints"
    //% blockId=rp_44 block="create slider joint for $s1=variables_get(mySprite) axis X $ax Y $ay"
    //% ax.defl=1 ay.defl=0
    export function createSliderJoint(s1: Sprite, ax: number, ay: number): void { }
    /** Create Rope Joint */
    //% group="Joints & Constraints"
    //% blockId=rp_45 block="create rope joint between $s1=variables_get(mySprite) and $s2=variables_get(otherSprite) max length $len"
    //% len.defl=40
    export function createRopeJoint(s1: Sprite, s2: Sprite, len: number): void { }
    /** Create Weld Joint */
    //% group="Joints & Constraints"
    //% blockId=rp_46 block="weld $s1=variables_get(mySprite) to $s2=variables_get(otherSprite)"
    export function createWeldJoint(s1: Sprite, s2: Sprite): void { }
    /** Set Joint Motor */
    //% group="Joints & Constraints"
    //% blockId=rp_47 block="set joint motor on $s1=variables_get(mySprite) speed $speed max torque $torque"
    export function setJointMotor(s1: Sprite, speed: number, torque: number): void { }
    /** Set Joint Limits */
    //% group="Joints & Constraints"
    //% blockId=rp_48 block="set joint limits on $s1=variables_get(mySprite) min $min max $max"
    export function setJointLimits(s1: Sprite, min: number, max: number): void { }
    /** Break Joint */
    //% group="Joints & Constraints"
    //% blockId=rp_49 block="break joint on $s1=variables_get(mySprite)"
    export function breakJoint(s1: Sprite): void { }
    /** Clear All Joints */
    //% group="Joints & Constraints"
    //% blockId=rp_50 block="clear all joints on $s1=variables_get(mySprite)"
    export function clearAllJoints(s1: Sprite): void { }
}
namespace engineParticles {
    // 1-10: Emitter Setup
    /** Create Particle Emitter */ //% blockId=part_1 block="create particle emitter of kind $kind at X $x Y $y" icon="\uf1b0"
    export function createEmitter(kind: number, x: number, y: number): void { }
    /** Set Emitter Rate */ //% blockId=part_2 block="set emitter emission rate to $rate per sec" icon="\uf1b0"
    export function setEmitterRate(rate: number): void { }
    /** Start Emitter */ //% blockId=part_3 block="start particle emitter" icon="\uf1b0"
    export function startEmitter(): void { }
    /** Stop Emitter */ //% blockId=part_4 block="stop particle emitter" icon="\uf1b0"
    export function stopEmitter(): void { }
    /** Burst Particles */ //% blockId=part_5 block="spawn particle burst count $cnt at X $x Y $y" icon="\uf1b0"
    export function burstParticles(cnt: number, x: number, y: number): void { }
    /** Set Particle Lifespan */ //% blockId=part_6 block="set particle lifespan to $ms ms" icon="\uf1b0"
    export function setParticleLife(ms: number): void { }
    /** Set Particle Speed */ //% blockId=part_7 block="set particle speed min $min max $max" icon="\uf1b0"
    export function setParticleSpeed(min: number, max: number): void { }
    /** Set Particle Angle */ //% blockId=part_8 block="set particle spread angle $deg degrees" icon="\uf1b0"
    export function setParticleAngle(deg: number): void { }
    /** Set Particle Gravity */ //% blockId=part_9 block="set particle gravity X $x Y $y" icon="\uf1b0"
    export function setParticleGravity(x: number, y: number): void { }
    /** Clear All Particles */ //% blockId=part_10 block="clear all active particles on screen" icon="\uf1b0"
    export function clearParticles(): void { }

    // 11-20: Advanced Dynamics & Styling
    /** Set Particle Image */ //% blockId=part_11 block="set particle image to $img" icon="\uf1b0"
    export function setParticleImage(img: Image): void { }
    /** Set Particle Color Fade */ //% blockId=part_12 block="enable particle color fading over time $on" icon="\uf1b0"
    export function fadeParticles(on: boolean): void { }
    /** Set Particle Shrink */ //% blockId=part_13 block="enable particle shrinking over time $on" icon="\uf1b0"
    export function shrinkParticles(on: boolean): void { }
    /** Set Particle Wind */ //% blockId=part_14 block="apply wind force X $x Y $y to particles" icon="\uf1b0"
    export function setParticleWind(x: number, y: number): void { }
    /** Set Emitter Follow */ //% blockId=part_15 block="attach emitter to follow $sprite" icon="\uf1b0"
    export function attachEmitter(sprite: Sprite): void { }
    /** Set Emitter Pos */ //% blockId=part_16 block="move emitter to X $x Y $y" icon="\uf1b0"
    export function moveEmitter(x: number, y: number): void { }
    /** Set Radial Spread */ //% blockId=part_17 block="set emitter shape to radial burst $on" icon="\uf1b0"
    export function radialEmitter(on: boolean): void { }
    /** Set Particle Drag */ //% blockId=part_18 block="set particle air resistance drag $d" icon="\uf1b0"
    export function setParticleDrag(d: number): void { }
    /** Set Spin Speed */ //% blockId=part_19 block="set particle rotation spin speed $s" icon="\uf1b0"
    export function setParticleSpin(s: number): void { }
    /** Get Active Count */ //% blockId=part_20 block="get total active particle count" icon="\uf1b0"
    export function getParticleCount(): number { return 0; }

    // 21-30: Visual FX Shaders
    /** Spawn Fire */ //% blockId=part_21 block="spawn preset fire effect at X $x Y $y" icon="\uf1b0"
    export function spawnFireFX(x: number, y: number): void { }
    /** Spawn Smoke */ //% blockId=part_22 block="spawn preset smoke effect at X $x Y $y" icon="\uf1b0"
    export function spawnSmokeFX(x: number, y: number): void { }
    /** Spawn Explosion */ //% blockId=part_23 block="spawn preset explosion effect at X $x Y $y" icon="\uf1b0"
    export function spawnExplosionFX(x: number, y: number): void { }
    /** Spawn Magic Sparkles */ //% blockId=part_24 block="spawn magical sparkle trail at X $x Y $y" icon="\uf1b0"
    export function spawnMagicFX(x: number, y: number): void { }
    /** Spawn Rain */ //% blockId=part_25 block="spawn weather rain particle stream" icon="\uf1b0"
    export function spawnRainFX(): void { }
    /** Spawn Snow */ //% blockId=part_26 block="spawn weather snow particle drift" icon="\uf1b0"
    export function spawnSnowFX(): void { }
    /** Spawn Blood/Gore */ //% blockId=part_27 block="spawn impact splatter effect at X $x Y $y" icon="\uf1b0"
    export function spawnSplatterFX(x: number, y: number): void { }
    /** Spawn Healing */ //% blockId=part_28 block="spawn green healing aura on $sprite" icon="\uf1b0"
    export function spawnHealingFX(sprite: Sprite): void { }
    /** Spawn Poison */ //% blockId=part_29 block="spawn toxic bubble effect on $sprite" icon="\uf1b0"
    export function spawnPoisonFX(sprite: Sprite): void { }
    /** Spawn Custom Trail */ //% blockId=part_30 block="attach custom trail particle to $sprite" icon="\uf1b0"
    export function attachTrail(sprite: Sprite): void { }

    // 31-50: Advanced Emission Control
    /** Set Max Particles */ //% blockId=part_31 block="set global max particle limit to $limit" icon="\uf1b0"
    export function setMaxParticles(limit: number): void { }
    /** Set Bounce Off Walls */ //% blockId=part_32 block="make particles bounce off tilemap walls $on" icon="\uf1b0"
    export function particleWallBounce(on: boolean): void { }
    /** Set Collision Destroy */ //% blockId=part_33 block="destroy particle on wall touch $on" icon="\uf1b0"
    export function particleWallKill(on: boolean): void { }
    /** Set Emitter Blend Mode */ //% blockId=part_34 block="set particle blend mode additive $on" icon="\uf1b0"
    export function particleAdditive(on: boolean): void { }
    /** Pause Emitter */ //% blockId=part_35 block="temporarily freeze particle updates $on" icon="\uf1b0"
    export function pauseParticles(on: boolean): void { }
    /** Set Size Range */ //% blockId=part_36 block="set particle size min $min max $max" icon="\uf1b0"
    export function setParticleSize(min: number, max: number): void { }
    /** Set Alpha Range */ //% blockId=part_37 block="set particle transparency min $min max $max" icon="\uf1b0"
    export function setParticleAlpha(min: number, max: number): void { }
    /** Set Emitter Cone */ //% blockId=part_38 block="set emitter directional cone angle $deg" icon="\uf1b0"
    export function setEmitterCone(deg: number): void { }
    /** Set Burst Velocity */ //% blockId=part_39 block="set burst velocity magnitude $v" icon="\uf1b0"
    export function setBurstVelocity(v: number): void { }
    /** Trigger Custom Emitter */ //% blockId=part_40 block="trigger custom event emitter ID $id" icon="\uf1b0"
    export function triggerCustomEmitter(id: string): void { }
    /** Set Custom Shader */ //% blockId=part_41 block="apply custom color lookup table shader $id" icon="\uf1b0"
    export function applyShader(id: string): void { }
    /** Screen Shake Particles */ //% blockId=part_42 block="shake screen intensity $i duration $ms ms" icon="\uf1b0"
    export function shakeScreen(i: number, ms: number): void { }
    /** Flash Screen */ //% blockId=part_43 block="flash screen color $c for $ms ms" icon="\uf1b0"
    export function flashScreen(c: number, ms: number): void { }
    /** Fade Screen In */ //% blockId=part_44 block="fade screen in from black over $ms ms" icon="\uf1b0"
    export function fadeIn(ms: number): void { }
    /** Fade Screen Out */ //% blockId=part_45 block="fade screen out to black over $ms ms" icon="\uf1b0"
    export function fadeOut(ms: number): void { }
    /** Set Pixelate Effect */ //% blockId=part_46 block="apply pixelation filter level $lvl" icon="\uf1b0"
    export function setPixelate(lvl: number): void { }
    /** Set Distortion Wave */ //% blockId=part_47 block="apply water ripple wave distortion $on" icon="\uf1b0"
    export function waterRipple(on: boolean): void { }
    /** Clear All FX */ //% blockId=part_48 block="reset all active screen shaders and filters" icon="\uf1b0"
    export function resetScreenFX(): void { }
    /** Save Particle Config */ //% blockId=part_49 block="save current emitter profile to slot $slot" icon="\uf1b0"
    export function saveEmitterConfig(slot: string): void { }
    /** Load Particle Config */ //% blockId=part_50 block="load emitter profile from slot $slot" icon="\uf1b0"
    export function loadEmitterConfig(slot: string): void { }
}
namespace enginePathfinding {
    // 1-10: Grid Setup
    /** Init Nav Grid */ //% blockId=path_1 block="initialize navigation grid width $w height $h" icon="\uf018"
    export function initGrid(w: number, h: number): void { }
    /** Set Walkable Tile */ //% blockId=path_2 block="mark tilemap tile $tile walkable $walkable" icon="\uf018"
    export function setTileWalkable(tile: Image, walkable: boolean): void { }
    /** Set Custom Cost */ //% blockId=path_3 block="set movement cost for tile $tile to $cost" icon="\uf018"
    export function setTileCost(tile: Image, cost: number): void { }
    /** Refresh Grid Map */ //% blockId=path_4 block="scan and update navigation grid from tilemap" icon="\uf018"
    export function scanTilemap(): void { }
    /** Add Obstacle */ //% blockId=path_5 block="add dynamic obstacle at grid X $x Y $y" icon="\uf018"
    export function addObstacle(x: number, y: number): void { }
    /** Remove Obstacle */ //% blockId=path_6 block="remove dynamic obstacle at grid X $x Y $y" icon="\uf018"
    export function removeObstacle(x: number, y: number): void { }
    /** Is Walkable */ //% blockId=path_7 block="is grid position X $x Y $y walkable?" icon="\uf018"
    export function isWalkable(x: number, y: number): boolean { return true; }
    /** Get Grid Width */ //% blockId=path_8 block="get navigation grid width" icon="\uf018"
    export function getGridWidth(): number { return 16; }
    /** Get Grid Height */ //% blockId=path_9 block="get navigation grid height" icon="\uf018"
    export function getGridHeight(): number { return 16; }
    /** Clear Grid */ //% blockId=path_10 block="clear all navigation data and obstacles" icon="\uf018"
    export function clearGrid(): void { }

    // 11-20: A* Path Generation
    /** Find Path */ //% blockId=path_11 block="calculate A* path from X $x1 Y $y1 to X $x2 Y $y2 for $sprite" icon="\uf018"
    export function findPath(sprite: Sprite, x1: number, y1: number, x2: number, y2: number): void { }
    /** Follow Path */ //% blockId=path_12 block="make $sprite follow calculated path at speed $v" icon="\uf018"
    export function followPath(sprite: Sprite, v: number): void { }
    /** Has Path */ //% blockId=path_13 block="does $sprite have an active path?" icon="\uf018"
    export function hasPath(sprite: Sprite): boolean { return false; }
    /** Stop Pathfinding */ //% blockId=path_14 block="stop $sprite path movement" icon="\uf018"
    export function stopPath(sprite: Sprite): void { }
    /** Get Next Waypoint X */ //% blockId=path_15 block="get $sprite next waypoint grid X" icon="\uf018"
    export function getNextWaypointX(sprite: Sprite): number { return 0; }
    /** Get Next Waypoint Y */ //% blockId=path_16 block="get $sprite next waypoint grid Y" icon="\uf018"
    export function getNextWaypointY(sprite: Sprite): number { return 0; }
    /** Path Distance */ //% blockId=path_17 block="get remaining path distance for $sprite" icon="\uf018"
    export function getRemainingPathDist(sprite: Sprite): number { return 0; }
    /** Set Heuristic */ //% blockId=path_18 block="set A* heuristic method to $type (manhattan, euclidean)" icon="\uf018"
    export function setHeuristic(type: string): void { }
    /** Allow Diagonal */ //% blockId=path_19 block="allow diagonal grid movement $on" icon="\uf018"
    export function allowDiagonal(on: boolean): void { }
    /** Smooth Path */ //% blockId=path_20 block="enable path waypoint smoothing $on" icon="\uf018"
    export function smoothPath(on: boolean): void { }

    // 21-30: Area & Flow Field Navigation
    /** Generate Flow Field */ //% blockId=path_21 block="generate flow field targeting X $x Y $y" icon="\uf018"
    export function generateFlowField(x: number, y: number): void { }
    /** Follow Flow Field */ //% blockId=path_22 block="make $sprite follow flow field speed $v" icon="\uf018"
    export function followFlowField(sprite: Sprite, v: number): void { }
    /** Get Flow Direction X */ //% blockId=path_23 block="get flow field vector X at X $x Y $y" icon="\uf018"
    export function getFlowX(x: number, y: number): number { return 0; }
    /** Get Flow Direction Y */ //% blockId=path_24 block="get flow field vector Y at X $x Y $y" icon="\uf018"
    export function getFlowY(x: number, y: number): number { return 0; }
    /** Clear Flow Field */ //% blockId=path_25 block="clear active flow field data" icon="\uf018"
    export function clearFlowField(): void { }
    /** Find Nearest Open Tile */ //% blockId=path_26 block="find nearest walkable tile to X $x Y $y" icon="\uf018"
    export function findNearestOpen(x: number, y: number): void { }
    /** Raycast Grid */ //% blockId=path_27 block="is grid line clear from X $x1 Y $y1 to X $x2 Y $y2?" icon="\uf018"
    export function raycastGrid(x1: number, y1: number, x2: number, y2: number): boolean { return true; }
    /** Set Max Search Steps */ //% blockId=path_28 block="set A* max search iterations limit to $limit" icon="\uf018"
    export function setMaxSearchSteps(limit: number): void { }
    /** Re-path On Block */ //% blockId=path_29 block="automatically re-path if blocked $on" icon="\uf018"
    export function autoRepath(on: boolean): void { }
    /** Get Path Length */ //% blockId=path_30 block="get total waypoints in $sprite path" icon="\uf018"
    export function getPathLength(sprite: Sprite): number { return 0; }

    // 31-50: Tactical Positioning & Cover
    /** Find Cover Point */ //% blockId=path_31 block="find best cover tile from $threat for $sprite" icon="\uf018"
    export function findCover(sprite: Sprite, threat: Sprite): void { }
    /** Find Flank Point */ //% blockId=path_32 block="find flank position around $target for $sprite" icon="\uf018"
    export function findFlank(sprite: Sprite, target: Sprite): void { }
    /** Is Position Visible */ //% blockId=path_33 block="is grid position X $x Y $y visible from X $tx Y $ty?" icon="\uf018"
    export function isGridVisible(x: number, y: number, tx: number, ty: number): boolean { return true; }
    /** Get Random Open Tile */ //% blockId=path_34 block="get random walkable grid coordinate" icon="\uf018"
    export function getRandomOpenTile(): void { }
    /** Lock Tile Zone */ //% blockId=path_35 block="temporarily lock zone from X $x1 Y $y1 to X $x2 Y $y2" icon="\uf018"
    export function lockZone(x1: number, y1: number, x2: number, y2: number): void { }
    /** Unlock Tile Zone */ //% blockId=path_36 block="unlock zone from X $x1 Y $y1 to X $x2 Y $y2" icon="\uf018"
    export function unlockZone(x1: number, y1: number, x2: number, y2: number): void { }
    /** Set Zone Cost Multiplier */ //% blockId=path_37 block="set zone movement penalty multiplier to $m" icon="\uf018"
    export function setZoneCost(m: number): void { }
    /** Draw Debug Grid */ //% blockId=path_38 block="show navigation grid debug overlay $on" icon="\uf018"
    export function showGridDebug(on: boolean): void { }
    /** Draw Debug Path */ //% blockId=path_39 block="show $sprite active path debug line $on" icon="\uf018"
    export function showPathDebug(sprite: Sprite, on: boolean): void { }
    /** Set Grid Offset X */ //% blockId=path_40 block="set navigation grid pixel offset X $x Y $y" icon="\uf018"
    export function setGridOffset(x: number, y: number): void { }
    /** Set Agent Radius */ //% blockId=path_41 block="set $sprite navigation body radius to $r tiles" icon="\uf018"
    export function setAgentRadius(sprite: Sprite, r: number): void { }
    /** Check Agent Fit */ //% blockId=path_42 block="can agent fit at grid X $x Y $y?" icon="\uf018"
    export function canAgentFit(x: number, y: number): boolean { return true; }
    /** Force Re-evaluate Path */ //% blockId=path_43 block="force $sprite to recalculate path immediately" icon="\uf018"
    export function forceRecalculate(sprite: Sprite): void { }
    /** Set Waypoint Threshold */ //% blockId=path_44 block="set waypoint arrival distance threshold to $px pixels" icon="\uf018"
    export function setWaypointThreshold(px: number): void { }
    /** On Waypoint Reached */ //% blockId=path_45 block="on $sprite reaches next waypoint" icon="\uf018"
    export function onWaypointReached(sprite: Sprite): boolean { return false; }
    /** On Destination Reached */ //% blockId=path_46 block="on $sprite reaches final path destination" icon="\uf018"
    export function onDestinationReached(sprite: Sprite): boolean { return false; }
    /** Save Grid Data */ //% blockId=path_47 block="save custom grid obstacles to memory" icon="\uf018"
    export function saveGridState(): void { }
    /** Load Grid Data */ //% blockId=path_48 block="load custom grid obstacles from memory" icon="\uf018"
    export function loadGridState(): void { }
    /** Get Distance Grid */ //% blockId=path_49 block="get distance map value at grid X $x Y $y" icon="\uf018"
    export function getDistanceMapVal(x: number, y: number): number { return 0; }
    /** Reset Grid Engine */ //% blockId=path_50 block="hard reset navigation pathfinder system" icon="\uf018"
    export function resetPathfinder(): void { }
}
namespace engineRigidPhysicsV2 {

    // ==========================================
    // 1-10: Basic Body Setup
    // ==========================================

    /** Add rigid body */
    //% group="Basic Setup"
    //% blockId=rp_v2_1 block="add rigid body to $sprite=variables_get(mySprite) mass $m"
    //% m.defl=1
    export function addRigidBody(sprite: Sprite, m: number): void { }

    /** Remove rigid body */
    //% group="Basic Setup"
    //% blockId=rp_v2_2 block="remove rigid body from $sprite=variables_get(mySprite)"
    export function removeRigidBody(sprite: Sprite): void { }

    /** Set mass */
    //% group="Basic Setup"
    //% blockId=rp_v2_3 block="set $sprite=variables_get(mySprite) mass to $m"
    //% m.defl=1
    export function setMass(sprite: Sprite, m: number): void { }

    /** Get mass */
    //% group="Basic Setup"
    //% blockId=rp_v2_4 block="get $sprite=variables_get(mySprite) mass"
    export function getMass(sprite: Sprite): number { return 1; }

    /** Set static */
    //% group="Basic Setup"
    //% blockId=rp_v2_5 block="set $sprite=variables_get(mySprite) immovable/static $isStatic"
    export function setStatic(sprite: Sprite, isStatic: boolean): void { }

    /** Is static */
    //% group="Basic Setup"
    //% blockId=rp_v2_6 block="is $sprite=variables_get(mySprite) static?"
    export function isStatic(sprite: Sprite): boolean { return false; }

    /** Set bouncing */
    //% group="Basic Setup"
    //% blockId=rp_v2_7 block="set $sprite=variables_get(mySprite) bounciness to $b"
    //% b.defl=0.5
    export function setBounciness(sprite: Sprite, b: number): void { }

    /** Get bouncing */
    //% group="Basic Setup"
    //% blockId=rp_v2_8 block="get $sprite=variables_get(mySprite) bounciness"
    export function getBounciness(sprite: Sprite): number { return 0; }

    /** Set friction */
    //% group="Basic Setup"
    //% blockId=rp_v2_9 block="set $sprite=variables_get(mySprite) friction to $f"
    //% f.defl=0.2
    export function setFriction(sprite: Sprite, f: number): void { }

    /** Get friction */
    //% group="Basic Setup"
    //% blockId=rp_v2_10 block="get $sprite=variables_get(mySprite) friction"
    export function getFriction(sprite: Sprite): number { return 0; }


    // ==========================================
    // 11-20: Forces and Impulses
    // ==========================================

    /** Set global gravity */
    //% group="Forces & Impulses"
    //% blockId=rp_v2_11 block="set global gravity X $x Y $y"
    //% x.defl=0 y.defl=300
    export function setGravity(x: number, y: number): void { }

    /** Apply continuous force */
    //% group="Forces & Impulses"
    //% blockId=rp_v2_12 block="apply continuous force X $x Y $y to $sprite=variables_get(mySprite)"
    export function applyForce(sprite: Sprite, x: number, y: number): void { }

    /** Apply sudden impulse */
    //% group="Forces & Impulses"
    //% blockId=rp_v2_13 block="apply sudden impulse X $x Y $y to $sprite=variables_get(mySprite)"
    export function applyImpulse(sprite: Sprite, x: number, y: number): void { }

    /** Clear forces */
    //% group="Forces & Impulses"
    //% blockId=rp_v2_14 block="clear all forces on $sprite=variables_get(mySprite)"
    export function clearForces(sprite: Sprite): void { }

    /** Set velocity directly */
    //% group="Forces & Impulses"
    //% blockId=rp_v2_15 block="set $sprite=variables_get(mySprite) rigid velocity X $x Y $y"
    export function setVelocity(sprite: Sprite, x: number, y: number): void { }

    /** Add velocity */
    //% group="Forces & Impulses"
    //% blockId=rp_v2_16 block="add rigid velocity X $x Y $y to $sprite=variables_get(mySprite)"
    export function addVelocity(sprite: Sprite, x: number, y: number): void { }

    /** Get velocity X */
    //% group="Forces & Impulses"
    //% blockId=rp_v2_17 block="get $sprite=variables_get(mySprite) rigid velocity X"
    export function getVelocityX(sprite: Sprite): number { return 0; }

    /** Get velocity Y */
    //% group="Forces & Impulses"
    //% blockId=rp_v2_18 block="get $sprite=variables_get(mySprite) rigid velocity Y"
    export function getVelocityY(sprite: Sprite): number { return 0; }

    /** Apply torque */
    //% group="Forces & Impulses"
    //% blockId=rp_v2_19 block="apply rotational torque $t to $sprite=variables_get(mySprite)"
    export function applyTorque(sprite: Sprite, t: number): void { }

    /** Apply angular impulse */
    //% group="Forces & Impulses"
    //% blockId=rp_v2_20 block="apply sudden angular impulse $t to $sprite=variables_get(mySprite)"
    export function applyAngularImpulse(sprite: Sprite, t: number): void { }


    // ==========================================
    // 21-30: Rotation & Angular Math
    // ==========================================

    /** Set angular velocity */
    //% group="Rotation & Angular"
    //% blockId=rp_v2_21 block="set $sprite=variables_get(mySprite) angular velocity $v"
    export function setAngularVelocity(sprite: Sprite, v: number): void { }

    /** Get angular velocity */
    //% group="Rotation & Angular"
    //% blockId=rp_v2_22 block="get $sprite=variables_get(mySprite) angular velocity"
    export function getAngularVelocity(sprite: Sprite): number { return 0; }

    /** Lock rotation */
    //% group="Rotation & Angular"
    //% blockId=rp_v2_23 block="lock $sprite=variables_get(mySprite) rotation $lock"
    export function lockRotation(sprite: Sprite, lock: boolean): void { }

    /** Is rotation locked */
    //% group="Rotation & Angular"
    //% blockId=rp_v2_24 block="is $sprite=variables_get(mySprite) rotation locked?"
    export function isRotationLocked(sprite: Sprite): boolean { return false; }

    /** Set center of mass X */
    //% group="Rotation & Angular"
    //% blockId=rp_v2_25 block="set $sprite=variables_get(mySprite) center of mass X offset $x"
    export function setCenterOfMassX(sprite: Sprite, x: number): void { }

    /** Set center of mass Y */
    //% group="Rotation & Angular"
    //% blockId=rp_v2_26 block="set $sprite=variables_get(mySprite) center of mass Y offset $y"
    export function setCenterOfMassY(sprite: Sprite, y: number): void { }

    /** Get center of mass X */
    //% group="Rotation & Angular"
    //% blockId=rp_v2_27 block="get $sprite=variables_get(mySprite) center of mass X"
    export function getCenterOfMassX(sprite: Sprite): number { return 0; }

    /** Get center of mass Y */
    //% group="Rotation & Angular"
    //% blockId=rp_v2_28 block="get $sprite=variables_get(mySprite) center of mass Y"
    export function getCenterOfMassY(sprite: Sprite): number { return 0; }

    /** Apply force at position */
    //% group="Rotation & Angular"
    //% blockId=rp_v2_29 block="apply force X $fx Y $fy at offset X $px Y $py to $sprite=variables_get(mySprite)"
    export function applyForceAtPos(sprite: Sprite, fx: number, fy: number, px: number, py: number): void { }

    /** Apply impulse at position */
    //% group="Rotation & Angular"
    //% blockId=rp_v2_30 block="apply impulse X $fx Y $fy at offset X $px Y $py to $sprite=variables_get(mySprite)"
    export function applyImpulseAtPos(sprite: Sprite, fx: number, fy: number, px: number, py: number): void { }


    // ==========================================
    // 31-40: Collisions & Materials
    // ==========================================

    /** Set physical material */
    //% group="Collisions & Materials"
    //% blockId=rp_v2_31 block="set $sprite=variables_get(mySprite) material to $mat (wood, metal, rubber, ice)"
    //% mat.defl="wood"
    export function setMaterial(sprite: Sprite, mat: string): void { }

    /** Enable collision callbacks */
    //% group="Collisions & Materials"
    //% blockId=rp_v2_32 block="enable advanced collision events for $sprite=variables_get(mySprite)"
    export function enableCollisions(sprite: Sprite): void { }

    /** On body collision enter */
    //% group="Collisions & Materials"
    //% blockId=rp_v2_33 block="on $sprite=variables_get(mySprite) enters collision with $other=variables_get(otherSprite)"
    export function onCollisionEnter(sprite: Sprite, other: Sprite): boolean { return false; }

    /** On body collision exit */
    //% group="Collisions & Materials"
    //% blockId=rp_v2_34 block="on $sprite=variables_get(mySprite) exits collision with $other=variables_get(otherSprite)"
    export function onCollisionExit(sprite: Sprite, other: Sprite): boolean { return false; }

    /** Get impact force */
    //% group="Collisions & Materials"
    //% blockId=rp_v2_35 block="get impact force of last collision"
    export function getImpactForce(): number { return 0; }

    /** Get impact normal X */
    //% group="Collisions & Materials"
    //% blockId=rp_v2_36 block="get impact normal X of last collision"
    export function getImpactNormalX(): number { return 0; }

    /** Get impact normal Y */
    //% group="Collisions & Materials"
    //% blockId=rp_v2_37 block="get impact normal Y of last collision"
    export function getImpactNormalY(): number { return 0; }

    /** Is touching ground */
    //% group="Collisions & Materials"
    //% blockId=rp_v2_38 block="is $sprite=variables_get(mySprite) touching rigid ground?"
    export function isTouchingGround(sprite: Sprite): boolean { return false; }

    /** Is touching ceiling */
    //% group="Collisions & Materials"
    //% blockId=rp_v2_39 block="is $sprite=variables_get(mySprite) touching rigid ceiling?"
    export function isTouchingCeiling(sprite: Sprite): boolean { return false; }

    /** Is touching wall */
    //% group="Collisions & Materials"
    //% blockId=rp_v2_40 block="is $sprite=variables_get(mySprite) touching rigid wall?"
    export function isTouchingWall(sprite: Sprite): boolean { return false; }
    // ==========================================
    // 41-50: Joints and Constraints
    // ==========================================
    /** Create Distance Joint */
    //% group="Joints & Constraints"
    //% blockId=rp_v2_41 block="create distance joint between $s1=variables_get(mySprite) and $s2=variables_get(otherSprite) dist $d"
    //% d.defl=30
    export function createDistanceJoint(s1: Sprite, s2: Sprite, d: number): void { }
    /** Create Spring Joint */
    //% group="Joints & Constraints"
    //% blockId=rp_v2_42 block="create spring joint between $s1=variables_get(mySprite) and $s2=variables_get(otherSprite) stiffness $k damp $d"
    //% k.defl=10 d.defl=0.5
    export function createSpringJoint(s1: Sprite, s2: Sprite, k: number, d: number): void { }
    /** Create Hinge Joint */
    //% group="Joints & Constraints"
    //% blockId=rp_v2_43 block="create hinge joint on $s1=variables_get(mySprite) at X $x Y $y"
    export function createHingeJoint(s1: Sprite, x: number, y: number): void { }
    /** Create Slider Joint */
    //% group="Joints & Constraints"
    //% blockId=rp_v2_44 block="create slider joint for $s1=variables_get(mySprite) axis X $ax Y $ay"
    //% ax.defl=1 ay.defl=0
    export function createSliderJoint(s1: Sprite, ax: number, ay: number): void { }
    /** Break Joint */
    //% group="Joints & Constraints"
    //% blockId=rp_v2_45 block="break joint on $s1=variables_get(mySprite)"
    export function breakJoint(s1: Sprite): void { }
    /** Set Joint Limit */
    //% group="Joints & Constraints"
    //% blockId=rp_v2_46 block="set joint limit min $min max $max for $s1=variables_get(mySprite)"
    export function setJointLimit(s1: Sprite, min: number, max: number): void { }
    /** Enable Joint Motor */
    //% group="Joints & Constraints"
    //% blockId=rp_v2_47 block="enable joint motor for $s1=variables_get(mySprite) speed $v force $f"
    export function enableJointMotor(s1: Sprite, v: number, f: number): void { }
    /** Raycast physics */
    //% group="Joints & Constraints"
    //% blockId=rp_v2_48 block="rigid raycast from X $x1 Y $y1 to X $x2 Y $y2"
    export function raycastPhysics(x1: number, y1: number, x2: number, y2: number): boolean { return false; }
    /** Get raycast hit X */
    //% group="Joints & Constraints"
    //% blockId=rp_v2_49 block="get rigid raycast hit X"
    export function getRaycastHitX(): number { return 0; }
    /** Get raycast hit Y */
    //% group="Joints & Constraints"
    //% blockId=rp_v2_50 block="get rigid raycast hit Y"
    export function getRaycastHitY(): number { return 0; }
}

/**
* Use this file to define custom functions and blocks.
* Read more at https://arcade.makecode.com/blocks/custom
*/

enum MyEnum {
    //% block="one"
    One,
    //% block="two"
    Two
}

/**
 * Custom blocks
 */
//% weight=100 color=#0fbc11 icon=""
namespace custom {
    /**
     * TODO: describe your function here
     * @param n describe parameter here, eg: 5
     * @param s describe parameter here, eg: "Hello"
     * @param e describe parameter here
     */
    //% block
    export function foo(n: number, s: string, e: MyEnum): void {
        // Add code here
    }

    /**
     * TODO: describe your function here
     * @param value describe value here, eg: 5
     */
    //% block
    export function fib(value: number): number {
        return value <= 1 ? value : fib(value - 1) + fib(value - 2);
    }
}
