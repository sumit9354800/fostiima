// GSC 404 report, November 2026 ("404 URL mapping.xlsx", sheet "Redirect Map",
// 190 rows). #<n> is the sheet row number. Paths are the sheet URLs without the
// host and without a trailing slash; next.config.ts redirects each with and
// without the slash, in one hop, as 301. Destinations exactly as in the sheet.
//
// - 184 rows "301 Redirect": GSC_404_NOV_2026_REDIRECTS (keys are destinations).
// - 3 rows "410 Gone (disable feeds)": GSC_404_NOV_2026_GONE, answered in src/proxy.ts.
// - 3 rows "Do not redirect: fix source link (leave 404/410)": #37 /$, #38 /&, #39 /p.
//   Not listed anywhere: they stay 404. "/$" and "/&" are string literals in
//   React's streaming-SSR runtime (Suspense comment markers), not site links;
//   no source of "/p" exists in the site or its third-party scripts.
//
// The 57 "/life-at-fostiima.php/nggallery/..." rows supersede the October
// sheet's "Keep 404" for those exact URLs only; every other gallery URL stays
// a 404. The ".webp-N" / ".jpg-N" conclave URLs were gallery React keys read
// from the page payload (fixed in conclave-conference/[slug]/page.tsx); these
// rules are the safety net for URLs Google already found.
//
// Pure data, imported by next.config.ts, src/app/robots.ts and src/proxy.ts.

export const GSC_404_NOV_2026_REDIRECTS: Readonly<
  Record<string, readonly string[]>
> = {
  "/programs/pgdm-finance": [
    "/programs/finance", // #1
  ],
  "/programs/pgdm-marketing": [
    "/programs/marketing", // #2
  ],
  "/blog/mba-colleges-in-delhi-fee-structure": [
    "/blog/mba-fee-structure", // #3
  ],
  "/contact-us": [
    "/request-callback", // #4
  ],
  "/faculties": [
    "/faculties/sl-ganapathi", // #5
  ],
  "/awards-accreditation": [
    "/blog/tag/aicte-approved-mba-college-in-delhi", // #6
  ],
  "/blog/how-pgdm-can-be-better-than-bba-courses-in-delhi": [
    "/blog/tag/bba-courses-in-delhi", // #7
  ],
  "/blog/top-business-school-in-delhi-which-is-the-best-ranked-business-school-in-india": [
    "/blog/tag/best-business-school-india", // #8
    "/blog/tag/business-school-in-delhi", // #11
    "/blog/tag/top-business-school-in-india", // #33
  ],
  "/blog/top-pgdm-institutes-in-delhi-ncr-courses-fees-admissions-career-opportunities": [
    "/blog/tag/best-pgdm-college-in-delhi", // #9
  ],
  "/blog/top-pgdm-institutes-in-india-admission-specializations-fees-career-scope": [
    "/blog/tag/best-pgdm-colleges-in-india", // #10
  ],
  "/blog/cat-exam-2024-exam-dates-syllabus-preparation-tips-registration-eligibility-pattern": [
    "/blog/tag/cat-entrance-exam", // #12
  ],
  "/blog/best-mba-colleges-accepting-cmat-score-in-delhi": [
    "/blog/tag/cmat-accepting-colleges-with-their-cut-off-and-fees", // #13
  ],
  "/blog/could-not-complete-your-cap-calls-do-not-lose-heart-elite-batch-is-here-for-you": [
    "/blog/tag/elite-batch", // #14
    "/blog/tag/fostiima-elite-bach", // #18
  ],
  "/blog/mba-entrance-exams-dates-2024-check-top-exams-key-dates": [
    "/blog/tag/entrance-exam", // #15
    "/blog/tag/exam-dates", // #16
  ],
  "/about-us": [
    "/blog/tag/fostiima-business-school", // #17
  ],
  "/": [
    "/blog/tag/fostiima", // #19
  ],
  "/blog/set-up-mock-interview-sessions-with-your-seniors-or-peers": [
    "/blog/tag/interview-tips-for-student", // #20
  ],
  "/blog/best-mba-colleges-in-delhi-ncr-comparing-roi-placement-packages-and-fees": [
    "/blog/tag/mba-college-in-delhi", // #21
    "/blog/tag/mba-college-of-delhi", // #22
    "/blog/tag/mba-colleges-in-delhi", // #23
    "/blog/tag/top-mba-college-in-delhi", // #34
  ],
  "/blog/mba-eligibility-admission-criteria-minimum-qualification-and-percentage-entrance-exams-2024": [
    "/blog/tag/mba-eligibility-criteria", // #24
  ],
  "/fee-structure": [
    "/blog/tag/mba-fees-in-delhi", // #25
  ],
  "/how-to-apply": [
    "/blog/tag/pgdm-admissions-2022-24", // #26
  ],
  "/programs/pgdm": [
    "/blog/tag/pgdm-college-in-delhi-ncr", // #27
    "/blog/tag/pgdm-college", // #28
    "/blog/tag/pgdm-colleges-in-delhi", // #29
  ],
  "/programs/pgdm-human-resource-management": [
    "/blog/tag/pgdm-hr", // #30
    "/blog/tag/pgdm-in-hrm-in-india", // #31
  ],
  "/programs": [
    "/blog/tag/pgdm-specialization", // #32
  ],
  "/blog/difference-between-ugc-and-aicte": [
    "/blog/tag/what-is-the-difference-between-ugc-and-aicte", // #35
  ],
  "/blog/xat-2025-notification-registration-exam-dates-pattern-syllabus-preparation-tips": [
    "/blog/tag/xat-college-in-india", // #36
  ],
  "/blog": [
    "/blog/2024/04", // #40
    "/blog/author/admin", // #41
    "/blog/author/admin/page/3", // #42
    "/blog/author/administrator", // #43
    "/blog/education/page/3", // #44
    "/blog/education/page/4", // #45
    "/blog/pgdm/page/2", // #46
  ],
  "/conclave-conference/responsible-ai-summit-2026": [
    "/conclave/AI-Conclave-2026/AI1.webp-0", // #50
    "/conclave/AI-Conclave-2026/AI10.webp-9", // #51
    "/conclave/AI-Conclave-2026/AI11.webp-10", // #52
    "/conclave/AI-Conclave-2026/AI12.webp-11", // #53
    "/conclave/AI-Conclave-2026/AI13.webp-12", // #54
    "/conclave/AI-Conclave-2026/AI14.webp-13", // #55
    "/conclave/AI-Conclave-2026/AI15.webp-14", // #56
    "/conclave/AI-Conclave-2026/AI16.webp-15", // #57
    "/conclave/AI-Conclave-2026/AI17.webp-16", // #58
    "/conclave/AI-Conclave-2026/AI18.webp-17", // #59
    "/conclave/AI-Conclave-2026/AI19.webp-18", // #60
    "/conclave/AI-Conclave-2026/AI2.webp-1", // #61
    "/conclave/AI-Conclave-2026/AI3.webp-2", // #62
    "/conclave/AI-Conclave-2026/AI4.webp-3", // #63
    "/conclave/AI-Conclave-2026/AI5.webp-4", // #64
    "/conclave/AI-Conclave-2026/AI6.webp-5", // #65
    "/conclave/AI-Conclave-2026/AI7.webp-6", // #66
    "/conclave/AI-Conclave-2026/AI8.webp-7", // #67
    "/conclave/AI-Conclave-2026/AI9.webp-8", // #68
  ],
  "/conclave-conference/aima-51st-nmc-2024": [
    "/conclave/aima/aima2.webp-1", // #69
    "/conclave/aima/aima3.webp-2", // #70
    "/conclave/aima/aima4.webp-3", // #71
    "/conclave/aima/aima5.webp-0", // #72
  ],
  "/conclave-conference/fostiima-convocation-2026": [
    "/conclave/convocation/convocation1.webp-0", // #73
    "/conclave/convocation/convocation10.webp-9", // #74
    "/conclave/convocation/convocation11.webp-10", // #75
    "/conclave/convocation/convocation12.webp-11", // #76
    "/conclave/convocation/convocation13.webp-12", // #77
    "/conclave/convocation/convocation14.webp-13", // #78
    "/conclave/convocation/convocation15.webp-14", // #79
    "/conclave/convocation/convocation16.webp-15", // #80
    "/conclave/convocation/convocation18.webp-16", // #81
    "/conclave/convocation/convocation19.webp-17", // #82
    "/conclave/convocation/convocation2.webp-1", // #83
    "/conclave/convocation/convocation20.webp-18", // #84
    "/conclave/convocation/convocation21.webp-19", // #85
    "/conclave/convocation/convocation22.webp-20", // #86
    "/conclave/convocation/convocation23.webp-21", // #87
    "/conclave/convocation/convocation3.webp-2", // #88
    "/conclave/convocation/convocation4.webp-3", // #89
    "/conclave/convocation/convocation5.webp-4", // #90
    "/conclave/convocation/convocation6.webp-5", // #91
    "/conclave/convocation/convocation7.webp-6", // #92
    "/conclave/convocation/convocation8.webp-7", // #93
    "/conclave/convocation/convocation9.webp-8", // #94
    "/life-at-fostiima.php/nggallery/album/convocation-2022/image/convocation09", // #134
  ],
  "/conclave-conference/margdarshak-2-award-ceremony": [
    "/conclave/margdarshak2/Margdarshak2-1.webp-0", // #95
    "/conclave/margdarshak2/Margdarshak2-10.webp-9", // #96
    "/conclave/margdarshak2/Margdarshak2-11.webp-10", // #97
    "/conclave/margdarshak2/Margdarshak2-12.webp-11", // #98
    "/conclave/margdarshak2/Margdarshak2-13.webp-12", // #99
    "/conclave/margdarshak2/Margdarshak2-2.webp-1", // #100
    "/conclave/margdarshak2/Margdarshak2-3.webp-2", // #101
    "/conclave/margdarshak2/Margdarshak2-4.webp-3", // #102
    "/conclave/margdarshak2/Margdarshak2-5.webp-4", // #103
    "/conclave/margdarshak2/Margdarshak2-6.webp-5", // #104
    "/conclave/margdarshak2/Margdarshak2-7.webp-6", // #105
    "/conclave/margdarshak2/Margdarshak2-8.webp-7", // #106
    "/conclave/margdarshak2/Margdarshak2-9.webp-8", // #107
    "/conclave/margdarshak2/Margdarshak2.0-1.jpg-0", // #108
    "/conclave/margdarshak2/Margdarshak2.0-10.jpg-9", // #109
    "/conclave/margdarshak2/Margdarshak2.0-11.jpg-10", // #110
    "/conclave/margdarshak2/Margdarshak2.0-12.jpg-11", // #111
    "/conclave/margdarshak2/Margdarshak2.0-13.jpg-12", // #112
    "/conclave/margdarshak2/Margdarshak2.0-2.jpg-1", // #113
    "/conclave/margdarshak2/Margdarshak2.0-3.jpg-2", // #114
    "/conclave/margdarshak2/Margdarshak2.0-4.jpg-3", // #115
    "/conclave/margdarshak2/Margdarshak2.0-5.jpg-4", // #116
    "/conclave/margdarshak2/Margdarshak2.0-6.jpg-5", // #117
    "/conclave/margdarshak2/Margdarshak2.0-7.jpg-6", // #118
    "/conclave/margdarshak2/Margdarshak2.0-8.jpg-7", // #119
    "/conclave/margdarshak2/Margdarshak2.0-9.jpg-8", // #120
  ],
  "/conclave-conference/margdarshak-3-award-ceremony": [
    "/conclave/margdarshak3/Margdarshak3-1.webp-0", // #121
    "/conclave/margdarshak3/Margdarshak3-10.webp-9", // #122
    "/conclave/margdarshak3/Margdarshak3-11.webp-10", // #123
    "/conclave/margdarshak3/Margdarshak3-12.webp-11", // #124
    "/conclave/margdarshak3/Margdarshak3-13.webp-12", // #125
    "/conclave/margdarshak3/Margdarshak3-2.webp-1", // #126
    "/conclave/margdarshak3/Margdarshak3-3.webp-2", // #127
    "/conclave/margdarshak3/Margdarshak3-4.webp-3", // #128
    "/conclave/margdarshak3/Margdarshak3-5.webp-4", // #129
    "/conclave/margdarshak3/Margdarshak3-6.webp-5", // #130
    "/conclave/margdarshak3/Margdarshak3-7.webp-6", // #131
    "/conclave/margdarshak3/Margdarshak3-8.webp-7", // #132
    "/conclave/margdarshak3/Margdarshak3-9.webp-8", // #133
  ],
  "/life-at-fostiima/cultural-events": [
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/1/image/14-1", // #135
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/1/image/18-1", // #136
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/1/image/23-1", // #137
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/1/image/40", // #138
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/1/image/41", // #139
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/1/image/51", // #140
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/1/image/54", // #141
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/1/image/61", // #142
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/2/image/22-1", // #143
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/2/image/27", // #144
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/2/image/44", // #145
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/2/image/51", // #146
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/2/image/63", // #147
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/3/image/10-1", // #148
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/3/image/14-1", // #149
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/3/image/15-1", // #150
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/3/image/16-1", // #151
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/3/image/17-1", // #152
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/3/image/20-1", // #153
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/3/image/21-1", // #154
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/3/image/22-1", // #155
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/3/image/23-1", // #156
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/3/image/24", // #157
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/3/image/25", // #158
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/3/image/26", // #159
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/3/image/29", // #160
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/3/image/3-1", // #161
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/3/image/30", // #162
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/3/image/32", // #163
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/3/image/34", // #164
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/3/image/35", // #165
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/3/image/36", // #166
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/3/image/38", // #167
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/3/image/41", // #168
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/3/image/42", // #169
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/3/image/44", // #170
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/3/image/45", // #171
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/3/image/46", // #172
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/3/image/55", // #173
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/3/image/56", // #174
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/3/image/57", // #175
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/3/image/59", // #176
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/3/image/6-1", // #177
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/3/image/60", // #178
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/3/image/61", // #179
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/3/image/62", // #180
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/3/image/63", // #181
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/3/image/64", // #182
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/3/image/65", // #183
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/3/image/7-1", // #184
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/page/3/image/9-1", // #185
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/pid--36/page/1", // #186
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/pid--36/page/2", // #187
    "/life-at-fostiima.php/nggallery/album/freshy-meet-2021-new/pid--9-1/page/3", // #188
  ],
  "/life-at-fostiima": [
    "/life-at-fostiima.php/nggallery/album/lohagarh-tour/image/img_8317", // #189
    "/life-at-fostiima.php/nggallery/album/orientation/image/img_1294", // #190
  ],
};

// "410 Gone (disable feeds)": retired WordPress tag feeds. The site has no feeds.
export const GSC_404_NOV_2026_GONE: readonly string[] = [
  "/blog/tag/best-business-school-india/feed", // #47
  "/blog/tag/best-mba-pgdm-specialization/feed", // #48
  "/blog/tag/best-pgdm-colleges-in-india/feed", // #49
];
