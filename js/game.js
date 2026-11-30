  function getEraVideoSrc(idx) {
    const file = ERA_VIDEO_FILES[idx] || ERA_VIDEO_FILES[0];
    return `./videos/${file}`;
  }
