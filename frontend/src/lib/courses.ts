export const COURSES = [
  {
    id: 'touch',
    title: 'Touch Typing Basics',
    icon: '⌨️',
    lessons: [
      { id: 't1', title: 'Home Row: Basic Letters', text: 'ff jj fj jf fff jjj fjf jfj fj jf fjfj jfjf dd kk dk kd ddd kkk dkd kdk dk kd dkdk kdkd ss ll sl ls sss lll sls lsl sl ls slsl lsls aa ;; a; ;a aaa ;;; a;a ;a; a; ;a a;a; ;a;a', targetWpm: 15 },
      { id: 't2', title: 'Home Row: 2-Letter Words', text: 'as fa la da sa ja ka all ask sad dad fall flask', targetWpm: 18 },
      { id: 't3', title: 'Home Row: Short Sentences', text: 'a lad had a sad dad. ask a dad. fall flask. all lads fall.', targetWpm: 20 },
      { id: 't4', title: 'Top Row: Basic Letters', text: 'ee ii ei ie rr uu ru ur tt yy ty yt ww oo wo ow qq pp qp pq', targetWpm: 15 },
      { id: 't5', title: 'Top Row: Short Words', text: 'we to out you our top put pit pot tip toy rip pit your out', targetWpm: 20 },
      { id: 't6', title: 'Top Row: Short Sentences', text: 'you out pit pot out. top tip your toy. rip pit your out. toy pot tip you.', targetWpm: 25 },
      { id: 't7', title: 'Bottom Row: Basic Letters', text: 'vv nn vn nv cc mm cm mc bb xx bx xb zz ,, z, ,z .. // ./ /.', targetWpm: 15 },
      { id: 't8', title: 'Bottom Row: Short Words', text: 'can man cab max box zoo zip mix cam van nav', targetWpm: 20 },
      { id: 't9', title: 'Bottom Row: Short Sentences', text: 'max can box zip. mix man van. cab zoo nav. man can cab box.', targetWpm: 25 },
      { id: 't10', title: 'All Rows: Paragraph Practice', text: 'This is a test of all the rows combined. You should be able to type faster now. Keep your fingers on the home row and reach out to other keys as needed. Practice makes perfect.', targetWpm: 30 }
    ]
  },
  {
    id: 'numbers',
    title: 'Numbers & Symbols',
    icon: '1️⃣',
    lessons: [
      { id: 'n1', title: 'Numbers: Basic', text: '11 22 33 44 55 66 77 88 99 00 12 34 56 78 90', targetWpm: 15 },
      { id: 'n2', title: 'Numbers: Mixed', text: '135 246 790 802 12345 67890 98765 43210 1029 3847 56', targetWpm: 18 },
      { id: 'n3', title: 'Symbols: Basic', text: '!@ #$ %^ &* () !@# $%^ &*() !#%@ $^&* !() @* #& $^ %', targetWpm: 15 },
      { id: 'n4', title: 'Symbols: Mixed', text: '[] {} \\| ;: \'" []{} \\|;:\'" [{]} |\\;:"\' ;/ [, .] {/ }.', targetWpm: 18 },
      { id: 'n5', title: 'Number/Symbol Sentences', text: 'He paid $45.99 for 2 items! Email me at test@example.com. Wait, really? Yes (100% true).', targetWpm: 20 }
    ]
  },
  {
    id: 'speed',
    title: 'Speed Building',
    icon: '⚡',
    lessons: [
      { id: 's1', title: 'Short Words Sprint', text: 'if it is as at by do go he in me my no of on or so to up us we', targetWpm: 35 },
      { id: 's2', title: 'Common Phrases', text: 'as well as in order to due to because of in addition to', targetWpm: 35 },
      { id: 's3', title: 'Pangrams', text: 'the quick brown fox jumps over the lazy dog pack my box with five dozen liquor jugs', targetWpm: 40 },
      { id: 's4', title: 'Speed Challenge 50 WPM', text: 'practice makes perfect the more you type the faster you will become keep your eyes on the screen', targetWpm: 50 },
    ]
  }
];
