import { defineCollection, z } from 'astro:content';

const site = defineCollection({
  type: 'data',
  schema: z.object({
    hero_image: z.string(),
    hero_image_caption: z.string(),
    hero_image_credit: z.string(),
    hero_eyebrow: z.string(),
    hero_title_line1: z.string(),
    hero_title_line2: z.string(),
    hero_title_line3: z.string(),
    hero_subtitle: z.string(),
    since_year: z.string(),
    about_portrait: z.string(),
    about_caption: z.string(),
    contact_phone_display: z.string(),
    contact_phone_dial: z.string(),
    contact_email: z.string(),
    contact_address: z.string(),
    contact_branch: z.string(),
    social_youtube: z.string(),
    social_instagram: z.string(),
    social_kakao: z.string(),
    main_video_id: z.string(),
    main_video_title: z.string(),
    main_video_date: z.string(),
    main_video_length: z.string(),
    main_video_description: z.string(),
  }),
});

const VOICE_MEMBERS = [
  'minjungmi', 'yuktaegyeom', 'josuyeon', 'choieunyoung',
  'choijongnam', 'hyunjinhyun', 'josuhyun', 'anggyeongsu', 'yunkyungjoo', 'kimmunjin',
] as const;

const weekly = defineCollection({
  type: 'content',
  schema: z.object({
    date: z.coerce.date(),
    vol: z.number(),
    title: z.string(),
    excerpt: z.string().optional(),
    book_quote: z.object({
      source: z.string().optional(),
      text: z.string().optional(),
    }).optional(),
    reading_time: z.string().default('4 MIN READ'),
    // 회차별 전용 페이지(/vol/{vol}/) 전용 고정 메타 — 회차마다 여기 박아 둔다.
    // (루트 `/`는 general.json 12/18 값을 쓰고, 이 값들이 루트를 덮지 않는다)
    hero_image: z.string().optional(),
    hero_caption: z.string().optional(),
    hero_credit: z.string().optional(),
    hero_alt: z.string().optional(),
    title_lines: z.array(z.string()).optional(),
    subtitle: z.string().optional(),
    voice_member: z.enum(VOICE_MEMBERS).optional(),
    voice_quote: z.string().optional(),
    snow: z.boolean().optional(),
  }),
});

const monthly = defineCollection({
  type: 'content',
  schema: z.object({
    issue_no: z.number(),
    date: z.coerce.date(),
    issue_month: z.string(),
    cover_title: z.string(),
    cover_deck: z.string(),
    piece_letter: z.object({
      title: z.string(),
      body: z.string(),
      book_quote: z.object({
        source: z.string().optional(),
        text: z.string().optional(),
      }).optional(),
      signature: z.string().default('민정미, from Chungmuro'),
    }),
    piece_case: z.object({
      title: z.string(),
      body: z.string(),
      case_tag: z.string().optional(),
    }),
    piece_news: z.object({
      title: z.string(),
      body: z.string(),
      comment: z.string(),
    }),
    piece_voice: z.object({
      member: z.enum([
        'minjungmi', 'yuktaegyeom', 'josuyeon', 'choieunyoung',
        'choijongnam', 'hyunjinhyun', 'josuhyun', 'anggyeongsu', 'yunkyungjoo', 'kimmunjin',
      ]),
      quote: z.string(),
    }),
    next_issue_label: z.string().default('NEXT ISSUE'),
  }),
});

const therapists = defineCollection({
  type: 'data',
  schema: z.object({
    member_no: z.number().min(1).max(20),
    name: z.string(),
    name_en: z.string().optional(),
    caption: z.string().optional(),
    years: z.string().default('1 YEAR'),
    extra_role: z.string().optional(),
    photo: z.string().optional(),
    external_link: z.string().optional(),
    external_link_label: z.string().default('PROFILE ↗'),
    is_leader: z.boolean().default(false),
  }),
});

const press = defineCollection({
  type: 'content',
  schema: z.object({
    outlet: z.string(),
    date: z.coerce.date(),
    title: z.string(),
    excerpt: z.string(),
    byline: z.string().optional(),
    url: z.string().url(),
  }),
});

export const collections = { site, weekly, monthly, therapists, press };
