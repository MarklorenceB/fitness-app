export const mockUser = {
  name: 'ALEXA REED',
  firstName: 'ALEXA',
  lastName: 'REED',
  age: 28,
  weight: 142,
  weightUnit: 'LBS',
  memberSince: 'Mar 2023',
  memberTier: 'Elite Member',
  avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDE_yhhFZu-eZNvOueEiDpyTwShUhWdxMOuZxR5RmX3GLV2-59lFK14hQfKlLK-6Ebavaa-YvnYEMeyoz7M_y627DpxDuQXeURiIbIWNlueJPV7LylRdm7ecgzx_JNm24EKaJVv_CIm5yNhyZH3vBUJvtxLYfystxls0YZGw_KEaE8C9HCXsOBRvzweIjHtifzhgsueGFnFXIVormdeCnrTpHV_0ZguRZoRVQYIabrJjDKHqT6-EsH6854XzteanpvPo_T1ZhTLxI8',
};

export const mockDashboard = {
  steps: 12482,
  goal: 15000,
  calories: 842,
  distance: 8.4,
  distanceUnit: 'mi',
  restingBPM: 72,
  recovery: 94,
  weeklyVolume: 42.8,
  flowIndex: 8.2,
};

export const mockWeeklyData = [
  { day: 'M', steps: 8200, hours: 1.2 },
  { day: 'T', steps: 11400, hours: 1.8 },
  { day: 'W', steps: 15200, hours: 2.4 },
  { day: 'T', steps: 9100, hours: 1.4 },
  { day: 'F', steps: 13800, hours: 2.1 },
  { day: 'S', steps: 16500, hours: 2.8 },
  { day: 'S', steps: 5400, hours: 0.8 },
];

export const mockRecentActivity = {
  title: 'Power Interval',
  intensity: 'High Intensity',
  timeAgo: '42 mins ago',
  avgBPM: 164,
  imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDX9VI-hhdtEw9r0oAUey0_tt2vbxR8xuZ0s6ztVbJMCNN0Rg-qJhe44pVeOxnhO8CcpSQKzRIz1rrrF1rxHAKP1aiNDQEpYd0xystfVkkw6QzAi62Gz-f-KG9N5q7FEtVAuO_kO8KBzuSIhIl32XuCk7WAaPiIaqwKd7p23ypiuX0ncEsGnn3_TWSZV58qbNZw_NlrMs4v0J7329bitQvtCyVnBDXXCIUyC2TR-yUydkRb8fJd0C1LTwv3y8oW7v7bUHsSN562J6Y',
};

export const mockActivitySession = {
  title: 'Morning Sprint',
  elapsed: '24:18',
  distance: 3.42,
  bpm: 164,
  pace: "7'12\"",
  steps: 4128,
  calories: 342,
};

export const mockRecords = [
  {
    id: 'fastest-5k',
    title: 'Fastest 5K',
    value: '19:42',
    icon: 'workspace-premium' as const,
    color: '#ffa84f',
    bgColor: 'rgba(255, 168, 79, 0.2)',
  },
  {
    id: 'streak',
    title: 'Streak',
    value: '12 DAYS',
    icon: 'local-fire-department' as const,
    color: '#bcff5f',
    bgColor: 'rgba(188, 255, 95, 0.2)',
  },
  {
    id: 'distance',
    title: 'Distance',
    value: '250 MI',
    icon: 'straighten' as const,
    color: '#679cff',
    bgColor: 'rgba(103, 156, 255, 0.2)',
    locked: true,
  },
];

export const mockHistory = [
  {
    id: '1',
    title: 'Upper Body Blast',
    date: 'Today',
    duration: '45m',
    calories: '320 kcal',
    icon: 'schedule',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCBGE6_kUvDRBmVit4fwQtDaXyIYwrrbXCg8gN6kQAwCWU_ATYgReH4k6DdnT3ER1u5zfKwSYzkRV5_SvCrnpmuHpM4FVJIEhrFnVGjIVwUjFGrD6fn0dyRcaNSx-Aff9rV9zA6mI1FVuBWPEKnvOB6EsIanm28aZstRlown2bsT6plY8ND86-Qu4_2fZ8UmEZQ_gfsburaVUhEkW6hL41qLyHkZwtOpOPh7OyD2r7uDLhKDxmboSvqIlfZWcZfvNwwUcHEMnjLUtE',
  },
  {
    id: '2',
    title: 'Morning Trail Run',
    date: 'Yesterday',
    stat1: '6.2 mi',
    stat2: '8:12 /mi',
    icon1: 'straighten',
    icon2: 'speed',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDF8l71YXyILdQHcDyqIy7ez4XdoRcB6t1Cp44YyIgtPTqn8_nvKDp2yVyP54y2CM5QaP-TzgY-f1btyAewo0hPhGyteTy9mAmIdqW6uEHPBlEbghDtP0RNA8y1v0MBg78AtKxyOaEH8Q4qekQ0oQR-zmT7VrJnDv5GA5DiWdCdzYqcPqHVBNZJ9sNvImnfrEUA1FxybZ5s0x4vHqyh-oE0xuXtnMwzk5lZ-FFvdWmIbmmOv6UFHg3DfSklm0thP_F4zuVYQeG-uBQ',
  },
  {
    id: '3',
    title: 'HIIT Recovery',
    date: 'Oct 24',
    stat1: '118 bpm',
    stat2: 'Moderate',
    icon1: 'favorite',
    icon2: 'bolt',
    imageUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBkO7cyCskzJTLV9E_HOWNSVH7PSqBNrnbg2EGwq9S5TEO03kbMMYRFfSdZ939fYxBDOgR8CqLaSGmo2Ra7KiEUQTRgDVESuL89HAHskTXY4dneYAKou0NxtKrq6QWLy_G3WHgXVhs_UYSVYTWaLWvdpTnW7l3vzOfFtleEOuMWGqs54KlTI3GlFVPNAmQW7TDk1H1tMU2dzQRv86miySMD-_zdsTX8qKzZeI-PVG59QLt1ADUsZm4qFK6aWK2ip-7gIsg1oh33yF8',
  },
];

export const mockGoals = {
  dailySteps: 12500,
  minSteps: 2000,
  maxSteps: 30000,
  weeklyTrainingDays: 5,
  activeBurn: 850,
};

export const mockBadges = [
  { id: 'first-step', title: 'First Step', description: 'Log your first activity', icon: 'directions-walk', unlocked: true },
  { id: '5k-day', title: '5K Day', description: 'Walk 5,000 steps in a day', icon: 'directions-run', unlocked: true },
  { id: '10k-club', title: '10K Club', description: 'Hit 10,000 steps', icon: 'flag', unlocked: false },
  { id: 'streak-3', title: 'Hat Trick', description: '3-day streak', icon: 'fitness-center', unlocked: false },
  { id: 'streak-7', title: 'Week Warrior', description: '7-day streak', icon: 'local-fire-department', unlocked: false },
  { id: 'marathon', title: 'Marathon', description: 'Walk 42km total', icon: 'emoji-events', unlocked: false },
];

export const heroImageUrl = 'https://lh3.googleusercontent.com/aida-public/AB6AXuD1y1ulr3KkEqbtbdDkuYXJYHsdSLsLJA4X0OLRfC5PtaxyZv8TxdvsBqbd5q7kTAKt_jU6dxdKuQjwFB4hRHXHZ00tJTalcFxeRDgD_HRWG3mAybTLHBP_2ncit0KrVH5QhBKmS6l1n0wXzO1wHaVI41PjRDdRMaSkD7Gj6D0wbzJ7oZ5x9EPkjoJMctTzpqUwTeCTP1ypeDOb5v0iceVIYtljUM5a8P7km_twAuwEeuywwzTD4AYB6WnMPASJgwoXbqLldyQLh-Q';

export const loginHeroUrl = 'https://lh3.googleusercontent.com/aida-public/AB6AXuD3ojfIaRSg2nT7nAYXJd1algfNv91uOKUhe8eA56PPddrnutpS_q8Sy7TK9GX9IpNHlOhKoavZlBeWoOhocp6iOkdo9BgTYwZhl2ntZlR6OnG1ycqqLvNU3ejGQ4QJZ20zfYHQxWEAPbMSJRU3Lk6sXyCRIG5CgypxJ32DM0PSXMOfi8zDILF1JUuBqijmV4EapOphe8kCPB8Z7uEF5DoAcgwvtS8Srq23CBaqL_AAZ3ZHKHTgb63WJM0YiVpsIqX-o1OOIua0mN4';

export const mapImageUrl = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCEyWfNBvn9ifMRiy_0eLEc8H03eZJi2bZ0OY920BESbUaoEPnnw_EHGHiBxeFXMeD23DdLS39AWSEk68NMOR92C211LQuLJk_6da2FfWzbAy0XJliphQS2fY-J3awSAV_Pe0ph_jrWTIUCgfdzaQquR-EwZfu9KUj9BuRSISms9B7RO_JP0aM2kP2HLJ6y_uCJJK5jjY_-CdZtdIIzQL6mWGeI8EdsMf3WcL2KSJcBz_QzGDMNCXEGidKxoWBhzvQEz5ZjlB0Z714';
