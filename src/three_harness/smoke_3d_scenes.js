window.buildScene = function (sceneIdx, THREE, kit, scene, camera) {
  if (sceneIdx === 0) {
    kit.setupLighting(scene, "daylight");
    scene.add(kit.createGround(0x5ea358, 80, true));
    const castle = kit.createHistoryProp("castle");
    castle.position.set(0, 0, -4.5);
    scene.add(castle);
    const guard = kit.createCharacter({ bodyColor: 0xb91c1c, accessory: "helmet" });
    guard.position.set(-1.3, 0, 1.5);
    scene.add(guard);
    const shield = kit.createHistoryProp("shield");
    shield.position.set(1.2, 1.2, 1.2);
    scene.add(shield);
    camera.position.set(0, 2.8, 9.5);
    camera.lookAt(0, 1.8, -1);
    return { guard, shield };
  }
  kit.setupLighting(scene, "underwater");
  const water = kit.createWater(60, 60, 0.0, 0x1e90ff);
  scene.add(water);
  const ship = kit.createHistoryProp("ship");
  ship.position.set(0, 0.2, -1.5);
  scene.add(ship);
  const sailor = kit.createCharacter({ bodyColor: 0x1e3a8a, accessory: "peci" });
  sailor.position.set(0, 0.9, -1.2);
  scene.add(sailor);
  camera.position.set(2.2, 3.0, 8.8);
  camera.lookAt(0, 1.2, -1);
  return { water, ship, sailor };
};
window.updateScene = function (sceneIdx, t, duration, THREE, kit, scene, camera, sceneData, state) {
  if (sceneIdx === 0) {
    state.guard.animateIdle(t);
    state.shield.rotation.y = t * 1.4;
    return;
  }
  state.water.update(t);
  state.ship.rotation.z = Math.sin(t * 1.3) * 0.06;
  state.sailor.animateIdle(t);
};
