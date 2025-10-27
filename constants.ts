import { Subject } from './types';
import BookIcon from './components/icons/BookIcon';
import MathIcon from './components/icons/MathIcon';
import ScienceIcon from './components/icons/ScienceIcon';
import GlobeIcon from './components/icons/GlobeIcon';
import EnglishIcon from './components/icons/EnglishIcon';

const placeholderVideoId = 'dQw4w9WgXcQ';

export const SUBJECTS: Subject[] = [
  {
    id: 'arabic',
    name: 'اللغة العربية',
    icon: BookIcon,
    color: 'blue',
    terms: [
      {
        id: 'ar-t1', name: 'الترم الأول', lessons: [
          { id: 'ar-t1-l1', title: 'سر الحياة', videoId: '9Z96b4kZinQ' },
          { id: 'ar-t1-l2', title: 'لم الوث ماء النهر', videoId: 'z2AfbeYaMfA' },
          { id: 'ar-t1-l3', title: 'المفعول به', videoId: 'YmsGQBqoXRI' },
          { id: 'ar-t1-l4', title: 'همزه القطع والف الوصل', videoId: 'BeRj9I7mm3Q' },
          { id: 'ar-t1-l5', title: 'بطل حل المشكلات', videoId: 'e9_lHkKfe0I' },
          { id: 'ar-t1-l6', title: 'حكاية عطاء', videoId: 'p_i3cqLRvjs' },
          { id: 'ar-t1-l7', title: 'هيا نحمي نيلنا', videoId: 'Yh0DntWZXSk' },
          { id: 'ar-t1-l8', title: 'لغة النصر', videoId: 'qMVqCp3KJWc' },
          { id: 'ar-t1-l9', title: 'رسالة عبر الزمن', videoId: 'tYbVEzgcvjc' },
          { id: 'ar-t1-l10', title: 'أخي الإنسان', videoId: '6jTzSyvvR2o' },
          { id: 'ar-t1-l11', title: 'كيف يصبح العالم أجمل', videoId: '3eHyvqwXAiU' },
          { id: 'ar-t1-l12', title: 'حائر امام محل الزهور', videoId: 'KMmRhb3OgAA' },
          { id: 'ar-t1-l13', title: 'جمال التنوع', videoId: 'OlHfYTmDmEs' },
        ]
      },
      {
        id: 'ar-t2', name: 'الترم الثاني', lessons: [
          { id: 'ar-t2-l1', title: 'الدرس الأول: البلاغة', videoId: placeholderVideoId },
          { id: 'ar-t2-l2', title: 'الدرس الثاني: التعبير الكتابي', videoId: placeholderVideoId },
        ]
      },
    ],
  },
  {
    id: 'english',
    name: 'اللغة الانجليزية',
    icon: EnglishIcon,
    color: 'pink',
    terms: [
       {
        id: 'en-t1', name: 'الترم الأول', lessons: [
          { id: 'en-t1-l1', title: 'الدرس الأول', videoId: '615tLY5jZ08' },
          { id: 'en-t1-l2', title: 'الدرس الثاني', videoId: 'RPbEnyn0FKI' },
          { id: 'en-t1-l3', title: 'الدرس الثالث', videoId: 'ni07dy5wpao' },
          { id: 'en-t1-l4', title: 'الدرس الرابع', videoId: '2KTaL3gJfy4' },
          { id: 'en-t1-l5', title: 'الدرس الخامس', videoId: '2TG1V1OIQ4U' },
          { id: 'en-t1-l6', title: 'الدرس السادس', videoId: 'xI8txTkt6Mk' },
          { id: 'en-t1-l7', title: 'الدرس السابع', videoId: 'YAnScHGLZE0' },
          { id: 'en-t1-l8', title: 'الدرس الثامن', videoId: 'aN-s19UalRQ' },
          { id: 'en-t1-l9', title: 'الدرس التاسع', videoId: 'q_ebj7iBiys' },
          { id: 'en-t1-l10', title: 'الدرس العاشر', videoId: 'EQLXOMEUqo8' },
          { id: 'en-t1-l11', title: 'الدرس الحادي عشر', videoId: 'RMiVchZYEIA' },
          { id: 'en-t1-l12', title: 'الدرس الثاني عشر', videoId: 'Y_JOSpP9auA' },
          { id: 'en-t1-l13', title: 'الدرس الثالث عشر', videoId: 'tmgzyCW_bEw' },
          { id: 'en-t1-l14', title: 'الدرس الرابع عشر', videoId: 'skyF0TtUUT8' },
          { id: 'en-t1-l15', title: 'الدرس الخامس عشر', videoId: '6Wcw8isWKgM' },
          { id: 'en-t1-l16', title: 'الدرس السادس عشر', videoId: 'ni0W9DwqLtk' },
          { id: 'en-t1-l17', title: 'الدرس السابع عشر', videoId: 'rgYkxtVV_E4' },
          { id: 'en-t1-l18', title: 'الدرس الثامن عشر', videoId: 'A_hWgspemrM' },
          { id: 'en-t1-l19', title: 'الدرس التاسع عشر', videoId: '9BDjM5WLiS8' },
          { id: 'en-t1-l20', title: 'الدرس العشرون', videoId: '0TdD4F6yG0o' },
        ]
      },
      {
        id: 'en-t2', name: 'الترم الثاني', lessons: [
          { id: 'en-t2-l1', title: 'Unit 3: At the Museum', videoId: placeholderVideoId },
          { id: 'en-t2-l2', title: 'Unit 4: In the City', videoId: placeholderVideoId },
        ]
      },
    ]
  },
  {
    id: 'social_studies',
    name: 'الدراسات الاجتماعية',
    icon: GlobeIcon,
    color: 'orange',
    terms: [
       {
        id: 'so-t1', name: 'الترم الأول', lessons: [
          { id: 'so-t1-l1', title: 'الدرس الأول: موقع مصر الفلكي', videoId: 'Y_F3RD2QUl0' },
          { id: 'so-t1-l2', title: 'الدرس الثاني: مظاهر سطح مصر', videoId: 'k0SlPlw3ndY' },
          { id: 'so-t1-l3', title: 'الدرس الثالث: مناخ بلدي', videoId: '9bVLXbDf-oM' },
          { id: 'so-t1-l4', title: 'الدرس الرابع: النباتات الطبيعية والحيوانات البرية', videoId: '7gquRq8OFho' },
          { id: 'so-t1-l5', title: 'الدرس الخامس: حياة المصرى القديم (عصور ما قبل التاريخ)', videoId: 'XXdU48EOrLg' },
          { id: 'so-t1-l6', title: 'الدرس السادس: حياة المصري القديم والعصور التاريخية', videoId: 'C7sySaQeOKA' },
          { id: 'so-t1-l7', title: 'الدرس السابع: مصر فى عصري البطالمة والرومان', videoId: '3pA30UIo92g' },
          { id: 'so-t1-l8', title: 'الثروة المعدنية ومصادر الطاقة', videoId: 'bqtbGbnf6Zg' },
          { id: 'so-t1-l9', title: 'موارد المياه', videoId: 'EUAsuQD_ANU' },
          { id: 'so-t1-l10', title: 'المشروعات القومية (رؤية مصر للمستقبل)', videoId: 'Ke-koXYOs8M' },
        ]
      },
      {
        id: 'so-t2', name: 'الترم الثاني', lessons: [
          { id: 'so-t2-l1', title: 'الدرس الأول: المواطنة', videoId: placeholderVideoId },
          { id: 'so-t2-l2', title: 'الدرس الثاني: الدولة الحديثة', videoId: placeholderVideoId },
        ]
      },
    ]
  },
  {
    id: 'science',
    name: 'العلوم',
    icon: ScienceIcon,
    color: 'purple',
    terms: [
       {
        id: 'sc-t1', name: 'الترم الأول', lessons: [
          { id: 'sc-t1-l1', title: 'احتياجات النبات', videoId: '4Z9nwLR4T-8' },
          { id: 'sc-t1-l2', title: 'انتقال الطاقة في النظام البيئي', videoId: 'CDIN33ntgA8' },
          { id: 'sc-t1-l3', title: 'التغيرات في الشبكات الغذائية', videoId: 'hMPwtngyY5k' },
          { id: 'sc-t1-l4', title: 'المادة في العالم من حولنا', videoId: 'NR4v2rURhKU' },
          { id: 'sc-t1-l5', title: 'وصف وقياس المادة', videoId: 'lFm9m9IxsWg' },
          { id: 'sc-t1-l6', title: 'مقارنة التغيرات في المادة', videoId: 'ZXiVh90Q4CU' },
          { id: 'sc-t1-l7', title: 'الجسيمات متناهية الصغر', videoId: 'i-vxhZvQWNg' },
          { id: 'sc-t1-l8', title: 'أنواع المادة', videoId: 'kOTIcAyjWug' },
          { id: 'sc-t1-l9', title: 'المخاليط', videoId: 'xLtBBPJOQiU' },
          { id: 'sc-t1-l10', title: 'حركة الجسيمات', videoId: 'q1gDEsHZRDc' },
          { id: 'sc-t1-l11', title: 'نماذج حركة الجسيمات', videoId: 'm4GnjfLUKVM' },
          { id: 'sc-t1-l12', title: 'مقارنة التغيرات في المادة (مفهوم 3)', videoId: '6bwg8DaZj_A' },
          { id: 'sc-t1-l13', title: 'العلاقات الغذائية بين الكائنات الحية', videoId: 'UiPvU88lyiw' },
          { id: 'sc-t1-l14', title: 'تأثير الإنسان على البيئة', videoId: 'KfztzChT0z4' },
          { id: 'sc-t1-l15', title: 'مراجعة نهائية على الوحدة الأولى', videoId: '3n5Y9qwzqpo' },
        ]
      },
      {
        id: 'sc-t2', name: 'الترم الثاني', lessons: [
          { id: 'sc-t2-l1', title: 'الدرس الأول: النظام البيئي', videoId: placeholderVideoId },
          { id: 'sc-t2-l2', title: 'الدرس الثاني: دورات الحياة', videoId: placeholderVideoId },
        ]
      },
    ]
  },
   {
    id: 'math',
    name: 'الرياضيات',
    icon: MathIcon,
    color: 'green',
    terms: [
       {
        id: 'ma-t1', name: 'الترم الأول', lessons: [
          { id: 'ma-t1-l1', title: 'الكسور العشرية حتي الجزء من الف', videoId: 'ktEdiTKogqk' },
          { id: 'ma-t1-l2', title: 'تغير القيم المكانية', videoId: 'adjg4z-EX6U' },
          { id: 'ma-t1-l3', title: 'مقارنة الكسور العشرية', videoId: '4QdoV9fv-_Y' },
          { id: 'ma-t1-l4', title: 'تقريب الكسور العشرية', videoId: 'unN6U6m3sBE' },
          { id: 'ma-t1-l5', title: 'مجموع الاعداد العشرية نمذجة جمع الكسور العشرية', videoId: '09TPEqxPIUk' },
          { id: 'ma-t1-l6', title: 'نمذجة طرح الكسور', videoId: 'tUBrHcCLzbU' },
          { id: 'ma-t1-l7', title: 'مسائل كلامية علي الكسور العشرية رياضيات', videoId: 'FoAvyfz2e1M' },
          { id: 'ma-t1-l8', title: 'التعبيرات الرياضية والمعادلات والمتغيرات', videoId: 'Fsr3xJ5618M' },
          { id: 'ma-t1-l9', title: 'المتغيرات في المعادلات القصص والإعداد', videoId: '4fMbrUFq77I' },
          { id: 'ma-t1-l10', title: 'تحليل العدد الي عامله الاولية العامل المشترك الاكبر (ع.م.أ)', videoId: 'S54JKUmB5Cg' },
          { id: 'ma-t1-l11', title: 'تحديد المضاعفات المضاعف المشترك الأصغر', videoId: '6gAeWetuvPU' },
          { id: 'ma-t1-l12', title: 'عوامل ام مضاعفات', videoId: 'lpuaUD276nM' },
          { id: 'ma-t1-l13', title: 'مراجعة شهر أكتوبر ( 1 ) مراجعة الوحدة الاولي رياضيا', videoId: 'P8UnK--gx1M' },
          { id: 'ma-t1-l14', title: 'استخدام نموذج مساحة المستطيل في الضرب خاصية التوزيع في عملية الضرب', videoId: 'vjAlpKOQiqs' },
          { id: 'ma-t1-l15', title: 'الضرب في عدد مكون من رقمين باستخدام الخوارزمية المعيارية', videoId: 'DpjhsP4h4M4' },
          { id: 'ma-t1-l16', title: 'مراجعة شهر أكتوبر مراجعة الوحدة الثانية', videoId: 'xmfAQQIXQog' },
          { id: 'ma-t1-l17', title: 'مسائل كلامية علي الضرب', videoId: 'r-EnJ95CJAk' },
          { id: 'ma-t1-l18', title: 'مراجعة اكتوبر رياضيات الصف الخامس مراجعة شهر أكتوبر', videoId: 'vT4N_iY31Hg' },
        ]
      },
      {
        id: 'ma-t2', name: 'الترم الثاني', lessons: [
          { id: 'ma-t2-l1', title: 'الدرس الأول: الهندسة والقياس', videoId: placeholderVideoId },
          { id: 'ma-t2-l2', title: 'الدرس الثاني: الاحتمالات', videoId: placeholderVideoId },
        ]
      },
    ]
  },
];