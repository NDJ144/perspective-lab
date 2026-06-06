import type { FC } from "react";
import type { VisualKey } from "@/data/slides";
import * as scenes from "./scenes";

export type VisualComponent = FC;

/**
 * Maps every VisualKey to a scene component. The Record type guarantees, at
 * compile time, that no key is missing and none is misspelled.
 */
export const visualRegistry: Record<VisualKey, VisualComponent> = {
  quietRoom: scenes.QuietRoom,
  vineBranches: scenes.VineBranches,
  kneelingLight: scenes.KneelingLight,
  atomUniverse: scenes.AtomUniverse,
  childThrone: scenes.ChildThrone,
  royalRobe: scenes.RoyalRobe,
  soldierArmor: scenes.SoldierArmor,
  washingClothes: scenes.WashingClothes,
  quietPreparation: scenes.QuietPreparation,
  phoneFading: scenes.PhoneFading,
  worshipFlame: scenes.WorshipFlame,
  notesToLight: scenes.NotesToLight,
  fourPillars: scenes.FourPillars,
  widowCoins: scenes.WidowCoins,
  lambToHeart: scenes.LambToHeart,
  offeringScale: scenes.OfferingScale,
  seedSeasons: scenes.SeedSeasons,
  wakingLight: scenes.WakingLight,
  warmNest: scenes.WarmNest,
  fightingSleep: scenes.FightingSleep,
  protectiveBeam: scenes.ProtectiveBeam,
  eyesUpDown: scenes.EyesUpDown,
  praiseWaves: scenes.PraiseWaves,
  seatsFilling: scenes.SeatsFilling,
  shadowsPushed: scenes.ShadowsPushed,
  livingSacrifice: scenes.LivingSacrifice,
  shepherdSeeking: scenes.ShepherdSeeking,
  calendarAvailable: scenes.CalendarAvailable,
  heartForgiven: scenes.HeartForgiven,
  peterByWater: scenes.PeterByWater,
  loveFlame: scenes.LoveFlame,
  shepherdFeeding: scenes.ShepherdFeeding,
  glowingBooks: scenes.GlowingBooks,
  seekSaveSeal: scenes.SeekSaveSeal,
  wheatChaffWind: scenes.WheatChaffWind,
  mirrorCorrection: scenes.MirrorCorrection,
  handGuiding: scenes.HandGuiding,
  amenRising: scenes.AmenRising,
  relationshipLine: scenes.RelationshipLine,
  worthyCrown: scenes.WorthyCrown,
};
