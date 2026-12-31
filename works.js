// FLUXUS home — archive data.
// WORKS: each entry becomes one block in the archive stream. `media` paths
// are relative to the site root; prefix a path with 'video:' for an mp4.
// Prefix 'light:' for dark artwork on a transparent background (shown on a light tile), 'bleed:' for full column width.
// `tags`: any of WEB, BRANDING, FURNITURE, 3D, PRINTS, MOTION, INTERACTION (drives the category filter).
// `hidden: true` keeps an entry here but leaves it off the site.
// Leave `year` empty ('') to show the type on its own. Leave out `client` to drop the Client row. Optional `link` adds a Website row; `mediaLink: true` makes the media open that link.
// Optional `preview: N` shows only the first N media inline (the rest via "View all").

window.FLUXUS_WORKS = [
  {
    project: "ODDCDJ",
    client: "Self-initiated",
    type: "Studio Website",
    year: "2026",
    link: "https://soxmfhvl123.github.io/oddcdj/",
    tags: ["WEB", "BRANDING", "INTERACTION"],
    mediaLink: true,
    media: [
      "video:resume/img/OTHERPROJECTS/oddcdj/oddcdj-site_opt.mp4"
    ]
  },
  {
    project: "CP-05 · Nowhere, fast",
    type: "3D Film",
    year: "2026",
    tags: ["3D", "MOTION"],
    media: [
      "video:resume/img/OTHERPROJECTS/CP-05/cp-05_opt.mp4"
    ]
  },
  {
    project: "FVC Records",
    client: "CHUGO.inc",
    type: "Brand Identity + Website",
    year: "",
    link: "https://fvc.ai.kr/",
    tags: ["BRANDING", "WEB", "3D"],
    mediaLink: true,
    media: [
      "video:resume/img/OTHERPROJECTS/fvc/fvc-desktop_opt.mp4",
      "video:resume/img/OTHERPROJECTS/fvc/fvc-phone_opt.mp4",
      "resume/img/OTHERPROJECTS/fvc/fvc-art-covers-003.webp",
      "resume/img/OTHERPROJECTS/fvc/fvc-art-banner.webp",
      "resume/img/OTHERPROJECTS/fvc/fvc-art-records.webp",
      "resume/img/OTHERPROJECTS/fvc/fvc-art-covers.webp",
      "resume/img/OTHERPROJECTS/fvc/fvc-art-goods.webp",
      "video:resume/img/OTHERPROJECTS/fvc/fvc logo rotate_opt.mp4"
    ]
  },
  {
    project: "Sleep Factory",
    hidden: true,
    client: "Self-initiated",
    type: "AI Film",
    year: "2026",
    tags: ["MOTION"],
    media: [
      "video:resume/img/OTHERPROJECTS/SLEEP FACTORY/sleep-factory_opt.mp4"
    ]
  },
  {
    project: "Dosan Social Pizza Club",
    client: "Dosan Social Club",
    type: "Brand Identity",
    year: "2026",
    tags: ["BRANDING", "PRINTS"],
    media: [
      "resume/img/OTHERPROJECTS/dosan-pizza/dspc-01-pizza-box.webp",
      "resume/img/OTHERPROJECTS/dosan-pizza/dspc-02-storefront.webp",
      "resume/img/OTHERPROJECTS/dosan-pizza/dspc-01-main-wall.webp",
      "resume/img/OTHERPROJECTS/dosan-pizza/dspc-menu-board.webp",
      "resume/img/OTHERPROJECTS/dosan-pizza/dspc-03-tshirts-v2.webp",
      "resume/img/OTHERPROJECTS/dosan-pizza/dspc-04-table-paper-v2.webp",
      "resume/img/OTHERPROJECTS/dosan-pizza/dspc-05-neon.webp",
      "resume/img/OTHERPROJECTS/dosan-pizza/dspc-06-takeaway.webp",
      "resume/img/OTHERPROJECTS/dosan-pizza/dspc-07-delivery.webp",
      "resume/img/OTHERPROJECTS/dosan-pizza/dspc-02-cherry-booth.webp",
      "resume/img/OTHERPROJECTS/dosan-pizza/dspc-03-counter-mural.webp",
      "resume/img/OTHERPROJECTS/dosan-pizza/dspc-stickers.webp",
      "resume/img/OTHERPROJECTS/dosan-pizza/dspc-01-the-last-slice.webp",
      "resume/img/OTHERPROJECTS/dosan-pizza/dspc-02-good-night-hunger.webp",
      "resume/img/OTHERPROJECTS/dosan-pizza/dspc-art-box.webp",
      "resume/img/OTHERPROJECTS/dosan-pizza/dspc-art-seal.webp"
    ]
  },
  {
    project: "Global Design Leadership Association",
    client: "CLAB",
    type: "Web Design",
    year: "2026",
    link: "https://globaldesignleadership.org/",
    tags: ["WEB"],
    mediaLink: true,
    media: [
      "video:resume/img/CLAB/CLAB_GLOBAL DESIGN LEADERSHIP/gdla-site-v7_opt.mp4"
    ]
  },
  {
    project: "WHY : 2027 — Humanity : Love & Excellence",
    client: "CLAB",
    type: "Event Identity",
    year: "2027",
    tags: ["BRANDING", "PRINTS"],
    media: [
      "resume/img/CLAB/CLAB_WHY_2027/why2027-lightbox.webp",
      "resume/img/CLAB/CLAB_WHY_2027/why2027-posters.webp",
      "resume/img/CLAB/CLAB_WHY_2027/why2027-banners.webp",
      "resume/img/CLAB/CLAB_WHY_2027/why2027-auditorium.webp",
      "resume/img/CLAB/CLAB_WHY_2027/why2027-subway.webp",
      "resume/img/CLAB/CLAB_WHY_2027/why2027-hoarding.webp",
      "resume/img/CLAB/CLAB_WHY_2027/why2027-booklets.webp",
      "resume/img/CLAB/CLAB_WHY_2027/why2027-badge.webp",
      "resume/img/CLAB/CLAB_WHY_2027/why2027-tote.webp"
    ]
  },
  {
    project: "WHY Global Forum Website",
    client: "CLAB",
    type: "Web Design",
    year: "2026",
    link: "http://whyglobalforum.com/",
    tags: ["WEB"],
    mediaLink: true,
    media: [
      "video:resume/img/CLAB/CLAB_WHY_Global_Forum_Website/why-site_opt.mp4"
    ]
  },
  {
    project: "CP-04",
    type: "3D Film",
    year: "2026",
    tags: ["3D", "MOTION"],
    media: [
      "video:resume/img/OTHERPROJECTS/CP-04/cp-04_opt.mp4"
    ]
  },
  {
    project: "CP-03",
    hidden: true,
    type: "3D Film",
    year: "2026",
    tags: ["3D", "MOTION"],
    media: [
      "video:resume/img/OTHERPROJECTS/CP-03/cp-03_opt.mp4"
    ]
  },
  {
    project: "ASTRA JIN · Christmas",
    client: "Self-initiated",
    type: "Interactive Web",
    year: "2026",
    tags: ["INTERACTION", "WEB"],
    link: "https://soxmfhvl123.github.io/astrajin/christmas",
    mediaLink: true,
    media: [
      "video:resume/img/OTHERPROJECTS/astrajin/astrajin-christmas_opt.mp4"
    ]
  },
  {
    project: "CP-02",
    type: "3D Film",
    year: "2026",
    tags: ["3D", "MOTION"],
    media: [
      "video:resume/img/OTHERPROJECTS/CP-02/cp-02_opt.mp4"
    ]
  },
  {
    project: "CP-01",
    type: "3D Film",
    year: "2026",
    tags: ["3D", "MOTION"],
    media: [
      "video:resume/img/OTHERPROJECTS/CP-01/cp-01_opt.mp4"
    ]
  },
  {
    project: "Choi Dong Jin",
    type: "Studio Website",
    year: "2026",
    tags: ["WEB", "BRANDING"],
    link: "https://cdj.kr/",
    mediaLink: true,
    media: [
      "video:resume/img/OTHERPROJECTS/CDJ/cdj-site_opt.mp4"
    ]
  },
  {
    project: "ONLY LOVE MAKES THE VASTNESS BEARABLE",
    client: "Self-initiated",
    type: "Interactive Typography Website",
    year: "2026",
    tags: ["WEB", "INTERACTION"],
    link: "https://soxmfhvl123.github.io/onlylovemakesthevastnessbearable/home/",
    mediaLink: true,
    media: [
      "video:resume/img/OTHERPROJECTS/ONLYLOVE/olm-pieces-v3_opt.mp4",
      "video:resume/img/OTHERPROJECTS/ONLYLOVE/love-3d-showreel_opt.mp4"
    ]
  },
  {
    project: "REF-ARCHIVE",
    client: "Self-initiated",
    type: "Reference Archive Website",
    year: "2026",
    tags: ["WEB"],
    link: "https://ref-archive.site/",
    mediaLink: true,
    media: [
      "video:resume/img/OTHERPROJECTS/REF-ARCHIVE/ref-web-v2_opt.mp4",
      "video:resume/img/OTHERPROJECTS/REF-ARCHIVE/ref-posters_opt.mp4"
    ]
  },
  {
    project: "FAKE CHURCH",
    client: "FAKE CHURCH",
    type: "Brand Identity + Lookbook",
    year: "2026",
    tags: ["BRANDING", "MOTION"],
    link: "https://fakechurch.xyz/",
    mediaLink: true,
    preview: 2,
    media: [
      "video:resume/img/OTHERPROJECTS/fakechurch/fc-logo_opt.mp4",
      "resume/img/OTHERPROJECTS/fakechurch/fc-last-supper-wide_web.webp",
      "resume/img/OTHERPROJECTS/fakechurch/fc-prayer_web.webp",
      "resume/img/OTHERPROJECTS/fakechurch/fc-fist-rings_web.webp",
      "resume/img/OTHERPROJECTS/fakechurch/fc-signet-hand_web.webp",
      "resume/img/OTHERPROJECTS/fakechurch/fc-bracelet_web.webp",
      "resume/img/OTHERPROJECTS/fakechurch/fc-necklace_web.webp"
    ]
  },
  {
    project: "DATAISM",
    client: "Self-initiated",
    type: "Interactive Web",
    year: "2026",
    tags: ["WEB", "INTERACTION"],
    link: "https://soxmfhvl123.github.io/dataism/",
    mediaLink: true,
    media: [
      "video:resume/img/OTHERPROJECTS/DATAISM/dataism-v2_opt.mp4"
    ]
  },
  {
    project: "Hi everyone",
    client: "Self-initiated",
    type: "Interactive Web",
    year: "2026",
    tags: ["WEB"],
    link: "https://soxmfhvl123.github.io/hi/hello-reel.html",
    mediaLink: true,
    media: [
      "video:resume/img/OTHERPROJECTS/HI EVERYONE/hi-everyone_opt.mp4"
    ]
  },
  {
    project: "ASTRA JIN",
    client: "Self-initiated",
    type: "Interactive Web",
    year: "2026",
    tags: ["INTERACTION", "WEB"],
    link: "https://soxmfhvl123.github.io/astrajin/",
    mediaLink: true,
    media: [
      "video:resume/img/OTHERPROJECTS/astrajin/astrajin-10s_opt.mp4"
    ]
  },
  {
    project: "DATASTREAM",
    client: "Self-initiated",
    type: "Interactive Web",
    year: "2026",
    tags: ["INTERACTION", "WEB", "3D"],
    link: "https://soxmfhvl123.github.io/datastream/",
    mediaLink: true,
    media: [
      "video:resume/img/OTHERPROJECTS/DATASTREAM/datastream_opt.mp4"
    ]
  },
  {
    project: "CLAWSET",
    client: "Self-initiated",
    type: "Brand Identity + Website",
    year: "2026",
    link: "https://soxmfhvl123.github.io/clawset/",
    tags: ["WEB", "BRANDING", "MOTION"],
    mediaLink: true,
    media: [
      "bleed:resume/img/OTHERPROJECTS/clawset/clawset_logo_white.webp",
      "video:resume/img/OTHERPROJECTS/clawset/clawset-scroll-v2_opt.mp4",
      "video:resume/img/OTHERPROJECTS/clawset/bianca.mp4",
      "video:resume/img/OTHERPROJECTS/clawset/jinx.mp4",
      "video:resume/img/OTHERPROJECTS/clawset/valka.mp4"
    ]
  },
  {
    project: "DREAM MAKER",
    client: "Self-initiated",
    type: "Furniture",
    year: "2026",
    tags: ["FURNITURE"],
    media: [
      "resume/img/OTHERPROJECTS/FURNITURE/DREAM MAKER/KakaoTalk_20260930_131447497_web.webp",
      "resume/img/OTHERPROJECTS/FURNITURE/DREAM MAKER/KakaoTalk_20260930_131447497_01_web.webp"
    ]
  },
  {
    project: "WARM WELCOME",
    client: "Self-initiated",
    type: "Furniture",
    year: "2026",
    tags: ["FURNITURE"],
    media: [
      "video:resume/img/OTHERPROJECTS/FURNITURE/WARM WELCOME/warm welcom_opt.mp4"
    ]
  },
  {
    project: "YELLOW BOX",
    client: "Self-initiated",
    type: "Furniture",
    year: "2026",
    tags: ["FURNITURE"],
    media: [
      "video:resume/img/OTHERPROJECTS/FURNITURE/YELLOW BOX/yellow box1_opt.mp4",
      "video:resume/img/OTHERPROJECTS/FURNITURE/YELLOW BOX/yellow box2_opt.mp4"
    ]
  },
  {
    project: "CLAB Brand Identity",
    client: "CLAB",
    type: "Brand Identity",
    year: "2025",
    tags: ["BRANDING", "MOTION"],
    media: [
      "video:resume/img/CLAB/CLAB_Brand_Identity/CLAB_NEW_GRADIENT_opt.mp4",
      "video:resume/img/CLAB/CLAB_Brand_Identity/CLAB_GRADIENT_1350_opt.mp4",
      "video:resume/img/CLAB/CLAB_Brand_Identity/CLAB_5_opt.mp4"
    ]
  },
  {
    project: "Global Design Forum 2025",
    client: "CLAB",
    type: "Key Visual",
    year: "2025",
    tags: ["PRINTS"],
    media: [
      "resume/img/CLAB/CLAB_Global_Design_Forum/CLAB_1_hq.webp",
      "resume/img/CLAB/CLAB_Global_Design_Forum/CLAB_2.png",
      "resume/img/CLAB/CLAB_Global_Design_Forum/CLAB_3_hq.webp",
      "resume/img/CLAB/CLAB_Global_Design_Forum/CLAB_4_hq.webp"
    ]
  },
  {
    project: "GRIT",
    client: "Self-initiated",
    type: "AI Motion Campaign",
    year: "2026",
    tags: ["MOTION"],
    media: [
      "video:resume/img/OTHERPROJECTS/GRIT/social_djinc_a_nike_athlete_throwing_a_punch_red_boxing_gloves_illum_8d3feeb2-6f2a-4579-bf27-1fb514a44311_3_opt.mp4",
      "video:resume/img/OTHERPROJECTS/GRIT/81087d55-7406-4f95-9ead-fa077a629f88_3_720_N_opt.mp4",
      "video:resume/img/OTHERPROJECTS/GRIT/social_djinc_a_nike_athlete_mid-air_performing_BMX_trick_vivid_neon__337eb86b-7150-426f-9428-bf045b8ff235_3_opt.mp4",
      "video:resume/img/OTHERPROJECTS/GRIT/social_djinc_a_nike_athlete_drawing_a_bow_vivid_red_arrow_tip_glowin_13ac2f5e-a914-489f-be46-7ef59dde406f_1_opt.mp4",
      "video:resume/img/OTHERPROJECTS/GRIT/2590dc71-eeb2-4664-8f27-191c7676fc7a_4_720_N_opt.mp4",
      "video:resume/img/OTHERPROJECTS/GRIT/social_djinc_a_nike_athlete_performing_a_trick_on_a_deep_red_skatebo_40b497ea-d89c-44b3-bc5e-c9404f13559d_3_opt.mp4",
      "video:resume/img/OTHERPROJECTS/GRIT/social_djinc_a_nike_athlete_snowboarding_mid-air_trick_colorful_wint_e6fe0126-d752-4481-ab17-ab3231c206f5_3_opt.mp4",
      "video:resume/img/OTHERPROJECTS/GRIT/social_djinc_a_nike_athlete_riding_horse_in_motion_wearing_bright_pu_73fa07c6-002c-434b-ad8b-a26059a623a6_0_opt.mp4",
      "video:resume/img/OTHERPROJECTS/GRIT/social_djinc_a_nike_athlete_lifting_weights_in_a_dark_gym_muscles_de_ca43b474-7564-41f8-bed4-db5673ee6f9a_3_opt.mp4",
      "video:resume/img/OTHERPROJECTS/GRIT/social_djinc_a_nike_athlete_ice_skating_on_a_frozen_lake_vivid_winte_530e81e1-dac6-451a-a2ec-742d67f8314d_1_opt.mp4",
      "video:resume/img/OTHERPROJECTS/GRIT/db8c1b64-9418-4f2f-a22b-2a1980cad2bb_3_720_N_opt.mp4",
      "video:resume/img/OTHERPROJECTS/GRIT/social_djinc_a_nike_athlete_skiing_downhill_in_heavy_snow_vibrant_wi_e405dab1-2c4e-4f8f-8bfe-ca3006e1f5c4_1_opt.mp4",
      "video:resume/img/OTHERPROJECTS/GRIT/social_djinc_a_nike_athlete_snowboarding_mid-air_trick_colorful_wint_b99df0c2-16c9-4970-af32-669d51d98b04_1_opt.mp4",
      "video:resume/img/OTHERPROJECTS/GRIT/011aa395-800d-40f7-b318-2d76034cd697_2_720_N_opt.mp4",
      "video:resume/img/OTHERPROJECTS/GRIT/120ff8b3-845a-429b-93ce-3aed9d9aae1a_2_720_N_opt.mp4",
      "video:resume/img/OTHERPROJECTS/GRIT/6cbea873-c726-4aa3-a92d-6b995d796d0b_4_720_N_opt.mp4",
      "video:resume/img/OTHERPROJECTS/GRIT/a900b1cd-64db-4990-964f-9ad5dd30c1ce_3_720_N_opt.mp4",
      "video:resume/img/OTHERPROJECTS/GRIT/e7c8d40a-5f46-4f09-926b-f26933fc421a_3_720_N_opt.mp4",
      "video:resume/img/OTHERPROJECTS/GRIT/fe653d7b-1b50-4375-b2f8-e069da76eaa0_2_720_N_opt.mp4",
      "video:resume/img/OTHERPROJECTS/GRIT/social_djinc_a_nike_athlete_mid-leap_over_bright_yellow_hurdle_bar_c_42dfab46-1f72-4fb5-9a49-e5d969f76b98_3_opt.mp4",
      "video:resume/img/OTHERPROJECTS/GRIT/social_djinc_a_nike_athlete_performing_a_high_kick_wearing_vivid_red_ff9707ab-a2f4-47ef-a20f-348ab1bda6c2_0_opt.mp4",
      "video:resume/img/OTHERPROJECTS/GRIT/social_djinc_a_nike_athlete_sprinting_up_a_wall_wearing_vivid_red_cl_f6863277-dec7-4f1c-8fc6-228e0fea0c52_0_opt.mp4",
      "video:resume/img/OTHERPROJECTS/GRIT/social_djinc_a_nike_athlete_stretching_in_studio_wearing_vivid_pink__ef803155-f143-45c4-bf21-e7604f8f92ad_0_opt.mp4",
      "video:resume/img/OTHERPROJECTS/GRIT/social_djinc_vibrant_color_a_nike_athlete_holding_a_throphy_dramatic_f6782a10-1f2a-407b-9725-001cc2877ef1_0_opt.mp4"
    ]
  },
  {
    project: "WAA Brand Identity",
    client: "CUZ Inc.",
    type: "Brand Identity + Guidelines",
    year: "2024",
    tags: ["BRANDING", "MOTION"],
    media: [
      "light:resume/img/CUZ/CUZ_Brand_Identity/CUZ_2_hq.webp",
      "resume/img/CUZ/CUZ_Brand_Identity/CUZ_9.png",
      "resume/img/CUZ/CUZ_Brand_Identity/CUZ_10_hq.webp",
      "resume/img/CUZ/CUZ_Brand_Identity/CUZ_11_hq.webp",
      "video:resume/img/CUZ/CUZ_Brand_Identity/CUZ_11_opt.mp4"
    ]
  },
  {
    project: "CUZ SPIRIT",
    client: "CUZ Inc.",
    type: "Poster + Welcome Kit",
    year: "2024",
    tags: ["PRINTS"],
    media: [
      "resume/img/CUZ/CUZ_Spirit/Group 2_web.webp",
      "resume/img/CUZ/CUZ_Spirit/CUZ_1_hq.webp",
      "resume/img/CUZ/CUZ_Spirit/CUZ_3_hq.webp",
      "video:resume/img/CUZ/CUZ_Spirit/CUZ_3_opt.mp4",
      "resume/img/CUZ/CUZ_Spirit/CUZ_4_hq.webp",
      "resume/img/CUZ/CUZ_Spirit/CUZ_5_hq.webp",
      "resume/img/CUZ/CUZ_Spirit/CUZ_6_hq.webp",
      "resume/img/CUZ/CUZ_Spirit/CUZ_7_hq.webp",
      "resume/img/CUZ/CUZ_Spirit/CUZ_8_hq.webp"
    ]
  },
  {
    project: "OFOTD / OSTIN Identity Renewal",
    client: "Oscar Futura",
    type: "Brand Identity",
    year: "2023",
    tags: ["BRANDING", "WEB", "3D", "MOTION"],
    media: [
      "resume/img/OSCARFUTURA/OSCAR_Brand_Identity/OSCARFUTURA_1_hq.webp",
      "video:resume/img/OSCARFUTURA/OSCAR_Brand_Identity/oforb_opt.mp4",
      "video:resume/img/OSCARFUTURA/OSCAR_Brand_Identity/Comp 4_1_opt.mp4",
      "video:resume/img/OSCARFUTURA/OSCAR_Brand_Identity/OSTIN_FLAG_opt.mp4",
      "light:resume/img/OSCARFUTURA/OSCAR_Brand_Identity/sinac card_web.webp",
      "light:resume/img/OSCARFUTURA/OSCAR_Brand_Identity/reik 3.png",
      "video:resume/img/OSCARFUTURA/OSCAR_Brand_Identity/reiktune poster_3_opt.mp4",
      "video:resume/img/OSCARFUTURA/OSCAR_Brand_Identity/3d scaned lesugi at ostin.mp4 1080_opt.mp4",
      "resume/img/OSCARFUTURA/OSCAR_Brand_Identity/Screenshot 2023-08-30 at 5.48.07 PM copy.jpg",
      "resume/img/OSCARFUTURA/OSCAR_Brand_Identity/OSCARFUTURA_7_hq.webp",
      "resume/img/OSCARFUTURA/OSCAR_Brand_Identity/OSCARFUTURA_8_hq.webp",
      "resume/img/OSCARFUTURA/OSCAR_Brand_Identity/OSCARFUTURA_6_hq.webp",
      "resume/img/OSCARFUTURA/OSCAR_Brand_Identity/OSCARFUTURA_10_hq.webp",
      "resume/img/OSCARFUTURA/OSCAR_Brand_Identity/OSCARFUTURA_11_hq.webp",
      "resume/img/OSCARFUTURA/OSCAR_Brand_Identity/OSCARFUTURA_9_hq.webp",
      "resume/img/OSCARFUTURA/OSCAR_Brand_Identity/OSCARFUTURA_2_hq.webp",
      "resume/img/OSCARFUTURA/OSCAR_Brand_Identity/OSCARFUTURA_3_hq.webp",
      "resume/img/OSCARFUTURA/OSCAR_Brand_Identity/OSCARFUTURA_4_hq.webp",
      "resume/img/OSCARFUTURA/OSCAR_Brand_Identity/OSCARFUTURA_5_hq.webp",
      "video:resume/img/OSCARFUTURA/OSCAR_Brand_Identity/OFOTD_REIKTUNE_web_no_logo_opt.mp4"
    ]
  },
  {
    project: "LESUGIATELIER 23SS Artwork",
    client: "Oscar Futura",
    type: "2D/3D Artwork",
    year: "2023",
    tags: ["3D", "MOTION"],
    media: [
      "video:resume/img/OSCARFUTURA/OSCAR_Artwork/FISH_WEB_opt.mp4",
      "resume/img/OSCARFUTURA/OSCAR_Artwork/FGEGG_web.webp",
      "resume/img/OSCARFUTURA/OSCAR_Artwork/OSCARFUTURA_14_hq.webp"
    ]
  },
  {
    project: "LESUGIATELIER Pop-up",
    client: "Oscar Futura",
    type: "Poster + Promotion",
    year: "2023",
    tags: ["PRINTS"],
    media: [
      "resume/img/OSCARFUTURA/OSCAR_Popup/OSCARFUTURA_0_hq.webp",
      "resume/img/OSCARFUTURA/OSCAR_Popup/OSCARFUTURA_12_hq.webp",
      "resume/img/OSCARFUTURA/OSCAR_Popup/OSCARFUTURA_13_hq.webp"
    ]
  },
  {
    project: "Seasonal Menu Cards",
    client: "NA:EUN Hospitality — Atomix, Atoboy",
    type: "Menu Design",
    year: "2022–23",
    tags: ["PRINTS"],
    media: [
      "resume/img/NAEUN/NAEUN_Seasonal/NAEUN_1_hq.webp",
      "resume/img/NAEUN/NAEUN_Seasonal/NAEUN_2_hq.webp",
      "resume/img/NAEUN/NAEUN_Seasonal/NAEUN_3_hq.webp",
      "resume/img/NAEUN/NAEUN_Seasonal/NAEUN_4_hq.webp",
      "resume/img/NAEUN/NAEUN_Seasonal/NAEUN_5_hq.webp",
      "resume/img/NAEUN/NAEUN_Seasonal/NAEUN_6_hq.webp",
      "resume/img/NAEUN/NAEUN_Seasonal/NAEUN_7_hq.webp",
      "resume/img/NAEUN/NAEUN_Seasonal/NAEUN_8_hq.webp",
      "resume/img/NAEUN/NAEUN_Seasonal/NAEUN_9_hq.webp",
      "resume/img/NAEUN/NAEUN_Seasonal/NAEUN_10_hq.webp",
      "resume/img/NAEUN/NAEUN_Seasonal/NAEUN_11_hq.webp",
      "resume/img/NAEUN/NAEUN_Seasonal/NAEUN_12_hq.webp",
      "resume/img/NAEUN/NAEUN_Seasonal/NAEUN_17.png",
      "resume/img/NAEUN/NAEUN_Seasonal/NAEUN_18.png",
      "resume/img/NAEUN/NAEUN_Seasonal/NAEUN_19.png",
      "resume/img/NAEUN/NAEUN_Seasonal/NAEUN_20.png",
      "resume/img/NAEUN/NAEUN_Seasonal/NAEUN_21.png",
      "resume/img/NAEUN/NAEUN_Seasonal/NAEUN_22.png",
      "resume/img/NAEUN/NAEUN_Seasonal/NAEUN_23.png",
      "resume/img/NAEUN/NAEUN_Seasonal/NAEUN_24.png",
      "resume/img/NAEUN/NAEUN_Seasonal/NAEUN_25.png",
      "resume/img/NAEUN/NAEUN_Seasonal/NAEUN_26.png",
      "resume/img/NAEUN/NAEUN_Seasonal/NAEUN_27.png"
    ]
  },
  {
    project: "ATOMIX Seasonal Menu Card",
    client: "ATOMIX",
    type: "Menu Card + 3D Motion",
    year: "2022–23",
    tags: ["PRINTS", "3D", "MOTION"],
    media: [
      "video:resume/img/NAEUN/ATOMIX_Seasonal_menu card/butert_opt.mp4",
      "video:resume/img/NAEUN/ATOMIX_Seasonal_menu card/namul-culture_opt.mp4",
      "video:resume/img/NAEUN/ATOMIX_Seasonal_menu card/KakaoTalk_20261002_004436245_opt.mp4",
      "resume/img/NAEUN/ATOMIX_Seasonal_menu card/tradit_web.webp"
    ]
  },
  {
    project: "ATOBOY",
    client: "ATOBOY",
    type: "Poster + Social Graphics",
    year: "2022–23",
    tags: ["PRINTS"],
    media: [
      "resume/img/NAEUN/NAEUN_ATOBOY/4 copy 3_web.webp",
      "resume/img/NAEUN/NAEUN_ATOBOY/11_web.webp",
      "resume/img/NAEUN/NAEUN_ATOBOY/Artboard 35 (1)_web.webp",
      "resume/img/NAEUN/NAEUN_ATOBOY/Untitled-6_web.webp",
      "resume/img/NAEUN/NAEUN_ATOBOY/now hiring_web.webp"
    ]
  },
  {
    project: "ATOBOY × KASAMA Collab Event",
    client: "NA:EUN Hospitality",
    type: "Visual + Menu Layout",
    year: "2022–23",
    tags: ["PRINTS"],
    media: [
      "resume/img/NAEUN/NAEUN_Collab/1p_web.webp",
      "resume/img/NAEUN/NAEUN_Collab/2p_web.webp",
      "resume/img/NAEUN/NAEUN_Collab/KakaoTalk_20221008_222724636_01_web.webp",
      "resume/img/NAEUN/NAEUN_Collab/NAEUN_13_hq.webp",
      "resume/img/NAEUN/NAEUN_Collab/NAEUN_14_hq.webp",
      "resume/img/NAEUN/NAEUN_Collab/NAEUN_15_hq.webp",
      "resume/img/NAEUN/NAEUN_Collab/NAEUN_16_hq.webp"
    ]
  },
  {
    project: "ATOMIX × ODETTE Menu Card + Website",
    client: "ATOMIX",
    type: "Menu Card + Website",
    year: "2023",
    tags: ["PRINTS", "WEB"],
    media: [
      "resume/img/NAEUN/NAEUN_Collab2/NAEUN_38.png",
      "video:resume/img/NAEUN/NAEUN_Collab2/NAEUN_39_opt.mp4",
      "video:resume/img/NAEUN/NAEUN_Collab2/NAEUN_40_opt.mp4"
    ]
  },
  {
    project: "NARO",
    client: "NA:EUN Hospitality",
    type: "Logo + Brand Launch",
    year: "2023",
    tags: ["BRANDING", "MOTION"],
    media: [
      "resume/img/NAEUN/NAEUN_Naro/NAEUN_28_hq.webp",
      "resume/img/NAEUN/NAEUN_Naro/NAEUN_29.png",
      "video:resume/img/NAEUN/NAEUN_Naro/NAEUN_30_opt.mp4",
      "video:resume/img/NAEUN/NAEUN_Naro/NAEUN_31_opt.mp4",
      "light:resume/img/NAEUN/NAEUN_Naro/IMG_1581_web.webp",
      "resume/img/NAEUN/NAEUN_Naro/Untitled-2_web.webp"
    ]
  },
  {
    project: "SEOUL SALON",
    client: "NA:EUN Hospitality",
    type: "Brand Identity + Tableware",
    year: "2023",
    tags: ["BRANDING"],
    media: [
      "resume/img/NAEUN/NAEUN_SEOUL SALON/seoulsalon1_web.webp",
      "resume/img/NAEUN/NAEUN_SEOUL SALON/07 copy_web.webp",
      "resume/img/NAEUN/NAEUN_SEOUL SALON/Square bandana Mockup by @PsdTheo copy_web.webp",
      "resume/img/NAEUN/NAEUN_SEOUL SALON/Artboard 17.png",
      "resume/img/NAEUN/NAEUN_Naro/NAEUN_35.jpg"
    ]
  },
  {
    project: "WON SOJU NYC Launch",
    client: "NA:EUN Hospitality",
    type: "Poster",
    year: "2023",
    tags: ["PRINTS"],
    media: [
      "resume/img/NAEUN/NAEUN_WonSoju/NAEUN_31.jpeg",
      "resume/img/NAEUN/NAEUN_WonSoju/NAEUN_32_hq.webp",
      "resume/img/NAEUN/NAEUN_WonSoju/NAEUN_33_hq.webp",
      "resume/img/NAEUN/NAEUN_WonSoju/NAEUN_34_hq.webp"
    ]
  },
  {
    project: "School of Design Intelligence",
    client: "Self-initiated",
    type: "Identity + Website",
    year: "2026",
    tags: ["WEB", "BRANDING", "MOTION"],
    media: [
      "resume/img/OTHERPROJECTS/School of Design Intelligence/1.jpg",
      "resume/img/OTHERPROJECTS/School of Design Intelligence/2.jpg",
      "resume/img/OTHERPROJECTS/School of Design Intelligence/3.webp",
      "resume/img/OTHERPROJECTS/School of Design Intelligence/4.jpg",
      "resume/img/OTHERPROJECTS/School of Design Intelligence/5.jpg",
      "resume/img/OTHERPROJECTS/School of Design Intelligence/6.jpg",
      "video:resume/img/OTHERPROJECTS/School of Design Intelligence/7_opt.mp4",
      "video:resume/img/OTHERPROJECTS/School of Design Intelligence/8_opt.mp4",
      "video:resume/img/OTHERPROJECTS/School of Design Intelligence/9_opt.mp4",
      "video:resume/img/OTHERPROJECTS/School of Design Intelligence/10_opt.mp4",
      "video:resume/img/OTHERPROJECTS/School of Design Intelligence/11_opt.mp4"
    ]
  },
  {
    project: "FLUXUS",
    client: "Self-initiated",
    type: "Studio Branding",
    year: "",
    tags: ["BRANDING", "PRINTS", "MOTION"],
    media: [
      "video:resume/img/OTHERPROJECTS/FLUXUS/Comp_opt.mp4",
      "video:resume/img/OTHERPROJECTS/FLUXUS/컴포지션_opt.mp4",
      "video:resume/img/OTHERPROJECTS/FLUXUS/MOTION POSTER_opt.mp4",
      "resume/img/OTHERPROJECTS/FLUXUS/FLUXUS_1.png",
      "resume/img/OTHERPROJECTS/FLUXUS/FLUXUS_2_hq.webp",
      "resume/img/OTHERPROJECTS/FLUXUS/FLUXUS_3_hq.webp",
      "resume/img/OTHERPROJECTS/FLUXUS/FLUXUS_4_hq.webp",
      "resume/img/OTHERPROJECTS/FLUXUS/FLUXUS_5_hq.webp",
      "resume/img/OTHERPROJECTS/FLUXUS/FLUXUS_6_hq.webp",
      "resume/img/OTHERPROJECTS/FLUXUS/FLUXUS_7_hq.webp",
      "resume/img/OTHERPROJECTS/FLUXUS/FLUXUS_8_hq.webp",
      "resume/img/OTHERPROJECTS/FLUXUS/FLUXUS_9_hq.webp",
      "resume/img/OTHERPROJECTS/FLUXUS/FLUXUS_10_hq.webp"
    ]
  },
  {
    project: "BBBD",
    client: "BBBD",
    type: "Brand Identity + Merchandise",
    year: "",
    tags: ["BRANDING"],
    media: [
      "resume/img/OTHERPROJECTS/bbbd/LOGO.png",
      "resume/img/OTHERPROJECTS/bbbd/MOCKUP_10_web.webp",
      "resume/img/OTHERPROJECTS/bbbd/MOCKUP_2_web.webp",
      "video:resume/img/OTHERPROJECTS/bbbd/Comp 2_1_opt.mp4",
      "resume/img/OTHERPROJECTS/bbbd/MOCKUP_6_web.webp",
      "resume/img/OTHERPROJECTS/bbbd/MOCKUP_8_web.webp",
      "resume/img/OTHERPROJECTS/bbbd/MOCKUP_9_web.webp",
      "resume/img/OTHERPROJECTS/bbbd/MOCKUP_4_web.webp",
      "resume/img/OTHERPROJECTS/bbbd/GRAPHICPACK_1.png",
      "resume/img/OTHERPROJECTS/bbbd/GRAPHICPACK_2.png",
      "resume/img/OTHERPROJECTS/bbbd/GRAPHICPACK_3.png",
      "resume/img/OTHERPROJECTS/bbbd/GRAPHICPACK_11.png",
      "resume/img/OTHERPROJECTS/bbbd/GRAPHICPACK_5_web.webp",
      "resume/img/OTHERPROJECTS/bbbd/GRAPHICPACK_9.png",
      "resume/img/OTHERPROJECTS/bbbd/GRAPHICPACK_10.png"
    ]
  },
  {
    project: "NAEBANGSA",
    client: "NAEBANGSA",
    type: "Brand Identity + Packaging",
    year: "",
    tags: ["BRANDING", "PRINTS"],
    media: [
      "resume/img/OTHERPROJECTS/NAEBANGSA/Frame 3_web.webp",
      "resume/img/OTHERPROJECTS/NAEBANGSA/4 copy_web.webp",
      "resume/img/OTHERPROJECTS/NAEBANGSA/FREE-015-October-November 2 copy_web.webp"
    ]
  },
  {
    project: "Dosan Social Club — FRIENDS",
    hidden: true,
    client: "Dosan Social Club",
    type: "Brand Identity",
    year: "",
    tags: ["BRANDING", "PRINTS"],
    media: [
      "resume/img/OTHERPROJECTS/FRIENDS/Poster copy_web.webp",
      "resume/img/OTHERPROJECTS/FRIENDS/FW_Sticker_11 copy_web.webp",
      "resume/img/OTHERPROJECTS/FRIENDS/Group 79_web.webp",
      "resume/img/OTHERPROJECTS/FRIENDS/cherry sweat_web.webp",
      "resume/img/OTHERPROJECTS/FRIENDS/01 copy_web.webp",
      "resume/img/OTHERPROJECTS/FRIENDS/osfke.png",
      "resume/img/OTHERPROJECTS/FRIENDS/Artboard 14.png",
      "resume/img/OTHERPROJECTS/FRIENDS/Artboard 13.png",
      "resume/img/OTHERPROJECTS/FRIENDS/Artboard 15.png",
      "resume/img/OTHERPROJECTS/FRIENDS/Artboard 17.png"
    ]
  },
  {
    project: "P2 SEOUL",
    client: "P2 GALLERY",
    type: "Brand Identity",
    year: "",
    tags: ["BRANDING", "MOTION"],
    media: [
      "video:resume/img/OTHERPROJECTS/P2/@@@@@@@@P2ALLCOMPS_1_opt.mp4",
      "resume/img/OTHERPROJECTS/P2/Poster copy 1_web.webp",
      "resume/img/OTHERPROJECTS/P2/Sign of Seoul mock-up 04 copy_web.webp",
      "resume/img/OTHERPROJECTS/P2/TAG_web.webp",
      "resume/img/OTHERPROJECTS/P2/양각 명함 copy.png",
      "resume/img/OTHERPROJECTS/P2/뒤  명함 copy.png"
    ]
  },
  {
    project: "SEOUL POTTERY AR Menu Cards Project",
    client: "ATOMIX",
    type: "3D Artwork + AR",
    year: "",
    tags: ["3D", "PRINTS"],
    media: [
      "resume/img/OTHERPROJECTS/SEOUL/Artboard 76_web.webp",
      "video:resume/img/OTHERPROJECTS/SEOUL/0bbd91d0bc8a4918a456dde656656d29_opt.mp4",
      "resume/img/OTHERPROJECTS/SEOUL/Artboard 77_web.webp",
      "video:resume/img/OTHERPROJECTS/SEOUL/5f62efd18b3e4c16adc9831a66cc0aa8_opt.mp4",
      "resume/img/OTHERPROJECTS/SEOUL/Artboard 78_web.webp",
      "video:resume/img/OTHERPROJECTS/SEOUL/80753dbf89db4136a4059e746d7fecb6_opt.mp4",
      "resume/img/OTHERPROJECTS/SEOUL/Artboard 79_web.webp",
      "video:resume/img/OTHERPROJECTS/SEOUL/82990482c78549fda83b0a2683eb795c_opt.mp4",
      "resume/img/OTHERPROJECTS/SEOUL/Artboard 80_web.webp",
      "video:resume/img/OTHERPROJECTS/SEOUL/8e84af2be0a749f2b8756499709f9d3f_opt.mp4",
      "resume/img/OTHERPROJECTS/SEOUL/Artboard 81_web.webp",
      "video:resume/img/OTHERPROJECTS/SEOUL/8e9964ebc55e4dd9bc4f8f98b541f8a5_opt.mp4",
      "resume/img/OTHERPROJECTS/SEOUL/Artboard 82_web.webp",
      "video:resume/img/OTHERPROJECTS/SEOUL/9cb1dfcf08784449b0d0b32da03ef93f_opt.mp4",
      "resume/img/OTHERPROJECTS/SEOUL/Artboard 83_web.webp",
      "video:resume/img/OTHERPROJECTS/SEOUL/a538d1934b394345baaad633e4264caa_opt.mp4",
      "resume/img/OTHERPROJECTS/SEOUL/Artboard 84_web.webp",
      "video:resume/img/OTHERPROJECTS/SEOUL/aab26da1221c459787bafd83406d46e9_opt.mp4",
      "resume/img/OTHERPROJECTS/SEOUL/Artboard 85_web.webp",
      "video:resume/img/OTHERPROJECTS/SEOUL/c96c21755cfe40ceaca41a935d7cdb0f_opt.mp4",
      "resume/img/OTHERPROJECTS/SEOUL/Artboard 86_web.webp",
      "video:resume/img/OTHERPROJECTS/SEOUL/efc4fdbe5e04407896363c520d90e6e9_opt.mp4",
      "resume/img/OTHERPROJECTS/SEOUL/Artboard 87_web.webp",
      "video:resume/img/OTHERPROJECTS/SEOUL/fb663623e8c94a42b4be3bd90cbb0dd8_opt.mp4"
    ]
  },
  {
    project: "Mastermind",
    client: "Mastermind (YouTube)",
    type: "Channel Branding + Logo",
    year: "",
    tags: ["BRANDING"],
    media: [
      "resume/img/OTHERPROJECTS/Mastermind/Mastermind_1.png",
      "resume/img/OTHERPROJECTS/Mastermind/Mastermind_2_hq.webp",
      "resume/img/OTHERPROJECTS/Mastermind/Mastermind_3_hq.webp",
      "resume/img/OTHERPROJECTS/Mastermind/Mastermind_4_hq.webp"
    ]
  },
  {
    project: "V-SIDE",
    client: "Self-initiated",
    type: "Poster Series",
    year: "2026",
    tags: ["PRINTS"],
    media: [
      "resume/img/OTHERPROJECTS/V-SIDE/-APT.--Rosé and Bruno Mars.png",
      "resume/img/OTHERPROJECTS/V-SIDE/-Birds of a Feather--Billie Eilish.png",
      "resume/img/OTHERPROJECTS/V-SIDE/-Espresso--Sabrina Carpenter.png",
      "resume/img/OTHERPROJECTS/V-SIDE/-Not Like Us--Kendrick Lamar.png",
      "resume/img/OTHERPROJECTS/V-SIDE/-Luther--Kendrick Lamar and SZA .png",
      "resume/img/OTHERPROJECTS/V-SIDE/Soda Pop.png",
      "resume/img/OTHERPROJECTS/V-SIDE/-30 for 30--SZA and Kendrick Lamar.png",
      "resume/img/OTHERPROJECTS/V-SIDE/-A Bar Song (Tipsy)--Shaboozey.png",
      "resume/img/OTHERPROJECTS/V-SIDE/-BMF--SZA.png",
      "resume/img/OTHERPROJECTS/V-SIDE/-Bed Chem--Sabrina Carpenter.png",
      "resume/img/OTHERPROJECTS/V-SIDE/-DTMF--Bad Bunny.png",
      "resume/img/OTHERPROJECTS/V-SIDE/-Denial Is a River--Doechii.png",
      "resume/img/OTHERPROJECTS/V-SIDE/-Die with a Smile--Lady Gaga and Bruno Mars_hq.webp",
      "resume/img/OTHERPROJECTS/V-SIDE/-Eoo--Bad Bunny.png",
      "resume/img/OTHERPROJECTS/V-SIDE/-Golden--Huntrix- Ejae, Audrey Nuna and Rei Ami.png",
      "resume/img/OTHERPROJECTS/V-SIDE/-Hard Fought Hallelujah--Brandon Lake and Jelly Roll.png",
      "resume/img/OTHERPROJECTS/V-SIDE/-Lose Control--Teddy Swims.png",
      "resume/img/OTHERPROJECTS/V-SIDE/-Manchild--Sabrina Carpenter.png",
      "resume/img/OTHERPROJECTS/V-SIDE/-Mutt--Leon Thomas.png",
      "resume/img/OTHERPROJECTS/V-SIDE/-Nokia--Drake.png",
      "resume/img/OTHERPROJECTS/V-SIDE/-Ordinary--Alex Warren.png",
      "resume/img/OTHERPROJECTS/V-SIDE/-Please Please Please--Sabrina Carpenter.png",
      "resume/img/OTHERPROJECTS/V-SIDE/-Somebody Loves Me--PartyNextDoor.png",
      "resume/img/OTHERPROJECTS/V-SIDE/-Sports Car--Tate McRae.png",
      "resume/img/OTHERPROJECTS/V-SIDE/-Squabble Up--Kendrick Lamar.png",
      "resume/img/OTHERPROJECTS/V-SIDE/-Stargazing--Myles Smith.png",
      "resume/img/OTHERPROJECTS/V-SIDE/-TV Off--Kendrick Lamar featuring Lefty Gunplay.png",
      "resume/img/OTHERPROJECTS/V-SIDE/-Timeless--The Weeknd and Playboi Carti.png",
      "resume/img/OTHERPROJECTS/V-SIDE/-What I Want--Morgan Wallen featuring Tate McRae.png",
      "resume/img/OTHERPROJECTS/V-SIDE/-What It Sounds Like--Huntrix- Ejae, Audrey Nuna and Rei Ami.png",
      "resume/img/OTHERPROJECTS/V-SIDE/-Wildflower--Billie Eilish.png",
      "resume/img/OTHERPROJECTS/V-SIDE/Post Malone featuring Morgan Wallen.png",
      "resume/img/OTHERPROJECTS/V-SIDE/-I'm Gonna Love You--Cody Johnson and Carrie Underwood.png"
    ]
  },
  {
    project: "VOID",
    client: "VOID",
    type: "Product Advertisement",
    year: "",
    tags: ["3D", "MOTION"],
    media: [
      "video:resume/img/OTHERPROJECTS/VOID/void_opt.mp4"
    ]
  },
  {
    project: "The Digital Mycelium",
    client: "Seongsuyul Orchestra Room",
    type: "Installation",
    year: "2026",
    tags: ["3D"],
    media: [
      "resume/img/OTHERPROJECTS/seongsuyul/seongsuyul1.png",
      "resume/img/OTHERPROJECTS/seongsuyul/seongsuyul2.png",
      "resume/img/OTHERPROJECTS/seongsuyul/seongsuyul3.png"
    ]
  },
  {
    project: "Juun.J",
    client: "Juun.J",
    type: "Fashion Advertisement",
    year: "",
    tags: ["MOTION"],
    media: [
      "video:resume/img/OTHERPROJECTS/juunj/juunj_opt.mp4"
    ]
  },
  {
    project: "KVIEK",
    client: "KVIEK",
    type: "Makgeolli Label Design",
    year: "",
    tags: ["PRINTS"],
    media: [
      "resume/img/OTHERPROJECTS/KVIEK/KVIEK_1_hq.webp"
    ]
  },
  {
    project: "MOIF",
    client: "Self-initiated",
    type: "Museum Branding",
    year: "",
    tags: ["BRANDING", "WEB"],
    media: [
      "resume/img/OTHERPROJECTS/MOIF/Group 1_hq.webp",
      "resume/img/OTHERPROJECTS/MOIF/MOIFNEW_1_hq.webp",
      "resume/img/OTHERPROJECTS/MOIF/MOIFNEW_2_hq.webp",
      "resume/img/OTHERPROJECTS/MOIF/MOIFNEW_3_hq.webp",
      "resume/img/OTHERPROJECTS/MOIF/MOIFNEW_4_hq.webp",
      "resume/img/OTHERPROJECTS/MOIF/MOIFNEW_5_hq.webp",
      "resume/img/OTHERPROJECTS/MOIF/MOIFNEW_6_hq.webp",
      "resume/img/OTHERPROJECTS/MOIF/MOIFNEW_7_hq.webp"
    ]
  },
  {
    project: "Choon",
    client: "Choon",
    type: "Fashion Advertisement",
    year: "",
    tags: ["MOTION"],
    media: [
      "video:resume/img/OTHERPROJECTS/CHOON/choon_opt.mp4"
    ]
  },
  {
    project: "NIKOTEA",
    client: "NIKOTEA",
    type: "Channel Branding + Packaging",
    year: "",
    tags: ["BRANDING", "PRINTS"],
    media: [
      "resume/img/OTHERPROJECTS/NIKOTEA/Tea Bag Mockup (5) copy_hq.webp",
      "video:resume/img/OTHERPROJECTS/NIKOTEA/Comp 1_opt.mp4",
      "resume/img/OTHERPROJECTS/NIKOTEA/Tea Bag Mockup (5) copydniwe_hq.webp",
      "resume/img/OTHERPROJECTS/NIKOTEA/Tea Bag Mockup (5) copydpwef_hq.webp",
      "resume/img/OTHERPROJECTS/NIKOTEA/Tea Bag Mockup (5) copydwdfgg_hq.webp",
      "resume/img/OTHERPROJECTS/NIKOTEA/Tea Bag Mockup (5) copydwnow_hq.webp",
      "resume/img/OTHERPROJECTS/NIKOTEA/Tea Bag Mockup (5) copyeweff_hq.webp",
      "resume/img/OTHERPROJECTS/NIKOTEA/Tea Bag Mockup (5) copyfjowog_hq.webp",
      "resume/img/OTHERPROJECTS/NIKOTEA/Tea Bag Mockup (532f) copy_hq.webp",
      "resume/img/OTHERPROJECTS/NIKOTEA/NIKOTEA_1.png",
      "light:resume/img/OTHERPROJECTS/NIKOTEA/NIKOTEA_2_hq.webp",
      "resume/img/OTHERPROJECTS/NIKOTEA/NIKOTEA_3_hq.webp",
      "light:resume/img/OTHERPROJECTS/NIKOTEA/NIKOTEA_4_hq.webp",
      "resume/img/OTHERPROJECTS/NIKOTEA/NIKOTEA_5_hq.webp",
      "resume/img/OTHERPROJECTS/NIKOTEA/NIKOTEA_6_hq.webp",
      "light:resume/img/OTHERPROJECTS/NIKOTEA/NIKOTEA_7_hq.webp",
      "resume/img/OTHERPROJECTS/NIKOTEA/NIKOTEA_8_hq.webp",
      "resume/img/OTHERPROJECTS/NIKOTEA/NIKOTEA_9_hq.webp",
      "resume/img/OTHERPROJECTS/NIKOTEA/NIKOTEA_10_hq.webp",
      "resume/img/OTHERPROJECTS/NIKOTEA/NIKOTEA_11_hq.webp",
      "resume/img/OTHERPROJECTS/NIKOTEA/NIKOTEA_12_hq.webp"
    ]
  },
  {
    project: "SEOUL2WHERE",
    client: "SEOUL2WHERE",
    type: "Channel Branding",
    year: "",
    tags: ["BRANDING", "PRINTS"],
    media: [
      "resume/img/OTHERPROJECTS/SEOUL2WHERE/SEOUL2WHERE_1_hq.webp",
      "resume/img/OTHERPROJECTS/SEOUL2WHERE/SEOUL2WHERE_2_hq.webp",
      "resume/img/OTHERPROJECTS/SEOUL2WHERE/SEOUL2WHERE_3_hq.webp",
      "resume/img/OTHERPROJECTS/SEOUL2WHERE/SEOUL2WHERE_4_hq.webp",
      "resume/img/OTHERPROJECTS/SEOUL2WHERE/SEOUL2WHERE_5.png",
      "resume/img/OTHERPROJECTS/SEOUL2WHERE/SEOUL2WHERE_6_hq.webp",
      "resume/img/OTHERPROJECTS/SEOUL2WHERE/SEOUL2WHERE_7_hq.webp"
    ]
  },
  {
    project: "ILLUSIONLOOM",
    client: "ILLUSIONLOOM",
    type: "Channel Branding",
    year: "",
    tags: ["BRANDING"],
    media: [
      "resume/img/OTHERPROJECTS/ILLUSIONLOOM/ILLUSIONLOOM_1_hq.webp"
    ]
  },
  {
    project: "VISIONAIRE",
    client: "VISIONAIRE",
    type: "Studio Branding",
    year: "",
    tags: ["BRANDING"],
    media: [
      "resume/img/OTHERPROJECTS/VISIONAIRE/VISIONAIRE_6_hq.webp",
      "resume/img/OTHERPROJECTS/VISIONAIRE/VISIONAIRE_7.png",
      "resume/img/OTHERPROJECTS/VISIONAIRE/VISIONAIRE_8.png",
      "resume/img/OTHERPROJECTS/VISIONAIRE/VISIONAIRE_9.png",
      "resume/img/OTHERPROJECTS/VISIONAIRE/VISIONAIRE_10.png",
      "resume/img/OTHERPROJECTS/VISIONAIRE/VISIONAIRE_11.png"
    ]
  },
  {
    project: "WALK, REPEAT, FORGET",
    client: "Self-initiated",
    type: "3D Artwork",
    year: "",
    tags: ["3D", "MOTION"],
    media: [
      "video:resume/img/OTHERPROJECTS/WALK,REPEAT,FORGET/wrf_opt.mp4"
    ]
  },
  {
    project: "LOST BALLS LOST BALLS",
    client: "LOST BALLS LOST BALLS",
    type: "Branding",
    year: "",
    tags: ["BRANDING"],
    media: [
      "resume/img/OTHERPROJECTS/LOST BALLS LOST BALLS/LOSTBALLS_1_hq.webp",
      "resume/img/OTHERPROJECTS/LOST BALLS LOST BALLS/LOSTBALLS_2_hq.webp",
      "resume/img/OTHERPROJECTS/LOST BALLS LOST BALLS/LOSTBALLS_3_hq.webp",
      "resume/img/OTHERPROJECTS/LOST BALLS LOST BALLS/LOSTBALLS_4_hq.webp",
      "resume/img/OTHERPROJECTS/LOST BALLS LOST BALLS/LOSTBALLS_5_hq.webp",
      "resume/img/OTHERPROJECTS/LOST BALLS LOST BALLS/LOSTBALLS_6_hq.webp",
      "resume/img/OTHERPROJECTS/LOST BALLS LOST BALLS/LOSTBALLS_7_hq.webp"
    ]
  },
  {
    project: "VSOP CITY BOY YY Personal Branding",
    hidden: true,
    client: "CHUGO.inc",
    type: "Branding",
    year: "2021",
    tags: ["BRANDING"],
    media: [
      "resume/img/OTHERPROJECTS/VSOPCITY BOY YY/VSOP CITY BOY YY.png"
    ]
  },
  {
    project: "Cosmophony",
    client: "Self-initiated",
    type: "Interactive Web",
    year: "2026",
    tags: ["INTERACTION", "WEB", "3D"],
    link: "https://soxmfhvl123.github.io/monosymphony/",
    mediaLink: true,
    media: [
      "video:resume/img/OTHERPROJECTS/COSMOPHONY/cosmophony-walkthrough_opt.mp4"
    ]
  },
  {
    project: "Digital Debris",
    client: "Self-initiated",
    type: "Interactive Web",
    year: "2026",
    tags: ["INTERACTION", "WEB", "3D"],
    link: "https://soxmfhvl123.github.io/digitaldebris/",
    mediaLink: true,
    media: [
      "video:resume/img/OTHERPROJECTS/DIGITAL DEBRIS/digital-debris-walkthrough_opt.mp4"
    ]
  }
];
window.FLUXUS_WORKS = window.FLUXUS_WORKS.filter(function (w) { return !w.hidden; });
