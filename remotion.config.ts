import { Config } from "@remotion/cli/config";
import { bundle } from "@remotion/bundler";

Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(92);
Config.setCrf(17);
Config.setGl("angle");

export const remotionConfig = {
  enableWorkers: true,
  workerCount: 4,
};
