/***************** 
 * Wsap-And *
 *****************/


// store info about the experiment session:
let expName = 'WSAP-And';  // from the Builder filename that created this script
let expInfo = {
    'Nama Lengkap': '',
};
let PILOTING = util.getUrlParameters().has('__pilotToken');

// Start code blocks for 'Before Experiment'
// init psychoJS:
const psychoJS = new PsychoJS({
  debug: true
});

// open window:
psychoJS.openWindow({
  fullscr: true,
  color: new util.Color([1, 1, 1]),
  units: 'height',
  waitBlanking: true,
  backgroundImage: '',
  backgroundFit: 'none',
});
// schedule the experiment:
psychoJS.schedule(psychoJS.gui.DlgFromDict({
  dictionary: expInfo,
  title: expName
}));

const flowScheduler = new Scheduler(psychoJS);
const dialogCancelScheduler = new Scheduler(psychoJS);
psychoJS.scheduleCondition(function() { return (psychoJS.gui.dialogComponent.button === 'OK'); },flowScheduler, dialogCancelScheduler);

// flowScheduler gets run if the participants presses OK
flowScheduler.add(updateInfo); // add timeStamp
flowScheduler.add(experimentInit);
flowScheduler.add(Instruction1RoutineBegin());
flowScheduler.add(Instruction1RoutineEachFrame());
flowScheduler.add(Instruction1RoutineEnd());
flowScheduler.add(Instruction3RoutineBegin());
flowScheduler.add(Instruction3RoutineEachFrame());
flowScheduler.add(Instruction3RoutineEnd());
const PtrialsLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(PtrialsLoopBegin(PtrialsLoopScheduler));
flowScheduler.add(PtrialsLoopScheduler);
flowScheduler.add(PtrialsLoopEnd);




flowScheduler.add(StartInstructionRoutineBegin());
flowScheduler.add(StartInstructionRoutineEachFrame());
flowScheduler.add(StartInstructionRoutineEnd());
const Trials1LoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(Trials1LoopBegin(Trials1LoopScheduler));
flowScheduler.add(Trials1LoopScheduler);
flowScheduler.add(Trials1LoopEnd);




flowScheduler.add(restRoutineBegin());
flowScheduler.add(restRoutineEachFrame());
flowScheduler.add(restRoutineEnd());
const Trials2LoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(Trials2LoopBegin(Trials2LoopScheduler));
flowScheduler.add(Trials2LoopScheduler);
flowScheduler.add(Trials2LoopEnd);




flowScheduler.add(EndRoutineBegin());
flowScheduler.add(EndRoutineEachFrame());
flowScheduler.add(EndRoutineEnd());
flowScheduler.add(quitPsychoJS, 'Thank you for your patience.', true);

// quit if user presses Cancel in dialog box:
dialogCancelScheduler.add(quitPsychoJS, 'Thank you for your patience.', false);

psychoJS.start({
  expName: expName,
  expInfo: expInfo,
  resources: [
    // resources:
    {'name': 'Ptrials.xlsx', 'path': 'Ptrials.xlsx'},
    {'name': 'TrialsSoc.xlsx', 'path': 'TrialsSoc.xlsx'},
    {'name': 'TrialsNonSoc.xlsx', 'path': 'TrialsNonSoc.xlsx'},
    {'name': 'himbauan.jpg', 'path': 'himbauan.jpg'},
    {'name': 'spasi.jpg', 'path': 'spasi.jpg'},
    {'name': 'Alur Tes.jpg', 'path': 'Alur Tes.jpg'},
    {'name': 'Kiri.jpg', 'path': 'Kiri.jpg'},
    {'name': 'Kanan.jpg', 'path': 'Kanan.jpg'},
    {'name': 'InstruksiTes.wav', 'path': 'InstruksiTes.wav'},
    {'name': 'Fokus.wav', 'path': 'Fokus.wav'},
    {'name': 'Tekan spasi.wav', 'path': 'Tekan spasi.wav'},
    {'name': 'Berikan Jawaban.wav', 'path': 'Berikan Jawaban.wav'},
    {'name': 'InstruksiMulai.wav', 'path': 'InstruksiMulai.wav'},
  ]
});

psychoJS.experimentLogger.setLevel(core.Logger.ServerLevel.INFO);


var currentLoop;
var frameDur;
async function updateInfo() {
  currentLoop = psychoJS.experiment;  // right now there are no loops
  expInfo['date'] = util.MonotonicClock.getDateStr();  // add a simple timestamp
  expInfo['expName'] = expName;
  expInfo['psychopyVersion'] = '2025.2.3';
  expInfo['OS'] = window.navigator.platform;


  // store frame rate of monitor if we can measure it successfully
  expInfo['frameRate'] = psychoJS.window.getActualFrameRate();
  if (typeof expInfo['frameRate'] !== 'undefined')
    frameDur = 1.0 / Math.round(expInfo['frameRate']);
  else
    frameDur = 1.0 / 60.0; // couldn't get a reliable measure so guess

  // add info from the URL:
  util.addInfoFromUrl(expInfo);
  

  
  psychoJS.experiment.dataFileName = (("." + "/") + `data/${expInfo["Nama Lengkap"]}_${expName}_${expInfo["date"]}`);
  psychoJS.experiment.field_separator = '\t';


  return Scheduler.Event.NEXT;
}


var Instruction1Clock;
var NextIns1;
var nextkey1;
var himbauan;
var space1;
var Instruction3Clock;
var StartInsP;
var AlurTes;
var InsP;
var startpkey;
var left3;
var right3;
var InsVoice;
var space3;
var PfixClock;
var PFix;
var PPrime;
var Fokus;
var PstimuliClock;
var PStimulus;
var PNext;
var TekanSpasi;
var pnextkey;
var pspace;
var PanswerClock;
var PQuestion;
var BerikanJawaban;
var panswer;
var pleft;
var pright;
var StartInstructionClock;
var StartTrial;
var StartTrialIns1;
var starttrialkey;
var startsound;
var startspace;
var fix1Clock;
var Fixcross1;
var Prime1;
var stimuli1Clock;
var Stimuli1;
var Next1;
var SpaceT1;
var Space;
var answer1Clock;
var Question1;
var Right;
var Left;
var AnswerT1;
var restClock;
var Rest;
var StartTrialIns2;
var RestNext;
var restspace;
var fix2Clock;
var Fix2;
var Prime2;
var stimulus2Clock;
var Stimulus2;
var Next2;
var SpaceT2;
var space;
var answer2Clock;
var Question2;
var right;
var left;
var AnswerT2;
var EndClock;
var Exit;
var globalClock;
var routineTimer;
async function experimentInit() {
  // Initialize components for Routine "Instruction1"
  Instruction1Clock = new util.Clock();
  NextIns1 = new visual.TextStim({
    win: psychoJS.window,
    name: 'NextIns1',
    text: 'Tekan tombol SPASI untuk melanjutkan',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.4)], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1.0000, -1.0000, -1.0000]),  opacity: undefined,
    depth: 0.0 
  });
  
  nextkey1 = new core.Mouse({
    win: psychoJS.window,
  });
  nextkey1.mouseClock = new util.Clock();
  himbauan = new visual.ImageStim({
    win : psychoJS.window,
    name : 'himbauan', units : undefined, 
    image : 'himbauan.jpg', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0.15], 
    draggable: false,
    size : [1.25, 0.625],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 512.0, interpolate : true, depth : -2.0 
  });
  space1 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'space1', units : undefined, 
    image : 'spasi.jpg', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [(- 0.65), (- 0.3)], 
    draggable: false,
    size : [0.2, 0.2],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  // Initialize components for Routine "Instruction3"
  Instruction3Clock = new util.Clock();
  StartInsP = new visual.TextStim({
    win: psychoJS.window,
    name: 'StartInsP',
    text: 'Silakan menekan tombol SPASI untuk memulai latihan',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.4)], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1.0000, -1.0000, -1.0000]),  opacity: undefined,
    depth: 0.0 
  });
  
  AlurTes = new visual.ImageStim({
    win : psychoJS.window,
    name : 'AlurTes', units : undefined, 
    image : 'Alur Tes.jpg', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0, 0.15], 
    draggable: false,
    size : [1.3, 0.65],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 512.0, interpolate : true, depth : -1.0 
  });
  InsP = new visual.TextStim({
    win: psychoJS.window,
    name: 'InsP',
    text: 'Sebelum melakukan pengerjaan yang sesungguhnya, Anda akan mengerjakan sesi latihan terlebih dahulu.\n\nSilakan bersiap!',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1.0000, -1.0000, -1.0000]),  opacity: undefined,
    depth: -2.0 
  });
  
  startpkey = new core.Mouse({
    win: psychoJS.window,
  });
  startpkey.mouseClock = new util.Clock();
  left3 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'left3', units : undefined, 
    image : 'Kiri.jpg', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0.5, (- 0.35)], 
    draggable: false,
    size : [0.2, 0.2],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  right3 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'right3', units : undefined, 
    image : 'Kanan.jpg', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0.75, (- 0.35)], 
    draggable: false,
    size : [0.2, 0.2],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -5.0 
  });
  InsVoice = new sound.Sound({
      win: psychoJS.window,
      value: 'A',
      secs: (- 1),
      });
  InsVoice.setVolume(1.0);
  InsVoice.isPlaying = false;
  InsVoice.isFinished = false;
  space3 = new visual.ImageStim({
    win : psychoJS.window,
    name : 'space3', units : undefined, 
    image : 'spasi.jpg', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [(- 0.65), (- 0.3)], 
    draggable: false,
    size : [0.2, 0.2],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -7.0 
  });
  // Initialize components for Routine "Pfix"
  PfixClock = new util.Clock();
  PFix = new visual.ShapeStim ({
    win: psychoJS.window, name: 'PFix', 
    vertices: 'cross', size:[0.03, 0.03],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color([-1.0000, -1.0000, -1.0000]), 
    fillColor: new util.Color([-1.0000, -1.0000, -1.0000]), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: 0, 
    interpolate: true, 
  });
  
  PPrime = new visual.TextStim({
    win: psychoJS.window,
    name: 'PPrime',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1.0000, -1.0000, -1.0000]),  opacity: undefined,
    depth: -1.0 
  });
  
  Fokus = new sound.Sound({
      win: psychoJS.window,
      value: 'A',
      secs: 1.25,
      });
  Fokus.setVolume(1.0);
  Fokus.isPlaying = false;
  Fokus.isFinished = false;
  // Initialize components for Routine "Pstimuli"
  PstimuliClock = new util.Clock();
  PStimulus = new visual.TextStim({
    win: psychoJS.window,
    name: 'PStimulus',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1.0000, -1.0000, -1.0000]),  opacity: undefined,
    depth: 0.0 
  });
  
  PNext = new visual.TextStim({
    win: psychoJS.window,
    name: 'PNext',
    text: 'Tekan tombol <SPASI> untuk melanjutkan',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.4)], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1.0000, -1.0000, -1.0000]),  opacity: undefined,
    depth: -1.0 
  });
  
  TekanSpasi = new sound.Sound({
      win: psychoJS.window,
      value: 'A',
      secs: (- 1),
      });
  TekanSpasi.setVolume(1.0);
  TekanSpasi.isPlaying = false;
  TekanSpasi.isFinished = false;
  pnextkey = new core.Mouse({
    win: psychoJS.window,
  });
  pnextkey.mouseClock = new util.Clock();
  pspace = new visual.ImageStim({
    win : psychoJS.window,
    name : 'pspace', units : undefined, 
    image : 'spasi.jpg', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [(- 0.65), (- 0.3)], 
    draggable: false,
    size : [0.2, 0.2],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  // Initialize components for Routine "Panswer"
  PanswerClock = new util.Clock();
  PQuestion = new visual.TextStim({
    win: psychoJS.window,
    name: 'PQuestion',
    text: 'Apakah kata dan kalimat berhubungan?\n\nJika IYA tekan tombol KANAN\nJika Tidak tekan tombol KIRI',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1.0000, -1.0000, -1.0000]),  opacity: undefined,
    depth: 0.0 
  });
  
  BerikanJawaban = new sound.Sound({
      win: psychoJS.window,
      value: 'A',
      secs: (- 1),
      });
  BerikanJawaban.setVolume(1.0);
  BerikanJawaban.isPlaying = false;
  BerikanJawaban.isFinished = false;
  panswer = new core.Mouse({
    win: psychoJS.window,
  });
  panswer.mouseClock = new util.Clock();
  pleft = new visual.ImageStim({
    win : psychoJS.window,
    name : 'pleft', units : undefined, 
    image : 'Kiri.jpg', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0.4, (- 0.3)], 
    draggable: false,
    size : [0.2, 0.2],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  pright = new visual.ImageStim({
    win : psychoJS.window,
    name : 'pright', units : undefined, 
    image : 'Kanan.jpg', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0.7, (- 0.3)], 
    draggable: false,
    size : [0.2, 0.2],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  // Initialize components for Routine "StartInstruction"
  StartInstructionClock = new util.Clock();
  StartTrial = new visual.TextStim({
    win: psychoJS.window,
    name: 'StartTrial',
    text: 'SESI LATIHAN TELAH SELESAI!\n\nSesi pengerjaan yang sesungguhnya akan segera dimulai.',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1.0000, -1.0000, -1.0000]),  opacity: undefined,
    depth: 0.0 
  });
  
  StartTrialIns1 = new visual.TextStim({
    win: psychoJS.window,
    name: 'StartTrialIns1',
    text: 'Tekan tombol SPASI untuk memulai pengerjaan',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.4)], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1.0000, -1.0000, -1.0000]),  opacity: undefined,
    depth: -1.0 
  });
  
  starttrialkey = new core.Mouse({
    win: psychoJS.window,
  });
  starttrialkey.mouseClock = new util.Clock();
  startsound = new sound.Sound({
      win: psychoJS.window,
      value: 'A',
      secs: (- 1),
      });
  startsound.setVolume(1.0);
  startsound.isPlaying = false;
  startsound.isFinished = false;
  startspace = new visual.ImageStim({
    win : psychoJS.window,
    name : 'startspace', units : undefined, 
    image : 'spasi.jpg', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [(- 0.65), (- 0.3)], 
    draggable: false,
    size : [0.2, 0.2],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -4.0 
  });
  // Initialize components for Routine "fix1"
  fix1Clock = new util.Clock();
  Fixcross1 = new visual.ShapeStim ({
    win: psychoJS.window, name: 'Fixcross1', units : 'height', 
    vertices: 'cross', size:[0.03, 0.03],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color([-1, -1, -1]), 
    fillColor: new util.Color([-1, -1, -1]), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: 0, 
    interpolate: true, 
  });
  
  Prime1 = new visual.TextStim({
    win: psychoJS.window,
    name: 'Prime1',
    text: '',
    font: 'Arial',
    units: 'height', 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: 1.0, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1, -1, -1]),  opacity: undefined,
    depth: -1.0 
  });
  
  // Initialize components for Routine "stimuli1"
  stimuli1Clock = new util.Clock();
  Stimuli1 = new visual.TextStim({
    win: psychoJS.window,
    name: 'Stimuli1',
    text: '',
    font: 'Arial',
    units: 'height', 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: 2.0, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1, -1, -1]),  opacity: undefined,
    depth: 0.0 
  });
  
  Next1 = new visual.TextStim({
    win: psychoJS.window,
    name: 'Next1',
    text: 'Tekan tombol <SPASI> untuk melanjutkan',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.4)], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1.0000, -1.0000, -1.0000]),  opacity: undefined,
    depth: -1.0 
  });
  
  SpaceT1 = new core.Mouse({
    win: psychoJS.window,
  });
  SpaceT1.mouseClock = new util.Clock();
  Space = new visual.ImageStim({
    win : psychoJS.window,
    name : 'Space', units : undefined, 
    image : 'spasi.jpg', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [(- 0.65), (- 0.3)], 
    draggable: false,
    size : [0.2, 0.2],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  // Initialize components for Routine "answer1"
  answer1Clock = new util.Clock();
  Question1 = new visual.TextStim({
    win: psychoJS.window,
    name: 'Question1',
    text: 'Apakah kata dan kalimat berhubungan?\n\nJika IYA tekan tombol KANAN\nJika Tidak tekan tombol KIRI',
    font: 'Arial',
    units: 'height', 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: 1.0, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1.0000, -1.0000, -1.0000]),  opacity: undefined,
    depth: 0.0 
  });
  
  Right = new visual.ImageStim({
    win : psychoJS.window,
    name : 'Right', units : undefined, 
    image : 'Kanan.jpg', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0.7, (- 0.3)], 
    draggable: false,
    size : [0.2, 0.2],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  Left = new visual.ImageStim({
    win : psychoJS.window,
    name : 'Left', units : undefined, 
    image : 'Kiri.jpg', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0.4, (- 0.3)], 
    draggable: false,
    size : [0.2, 0.2],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  AnswerT1 = new core.Mouse({
    win: psychoJS.window,
  });
  AnswerT1.mouseClock = new util.Clock();
  // Initialize components for Routine "rest"
  restClock = new util.Clock();
  Rest = new visual.TextStim({
    win: psychoJS.window,
    name: 'Rest',
    text: 'Istirahat Dulu Bentar\n(tunggu 5 detik untuk melanjutkan)',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1.0000, -1.0000, -1.0000]),  opacity: undefined,
    depth: 0.0 
  });
  
  StartTrialIns2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'StartTrialIns2',
    text: 'Tekan tombol SPASI untuk melanjutkan pengerjaan',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.4)], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1.0000, -1.0000, -1.0000]),  opacity: undefined,
    depth: -1.0 
  });
  
  RestNext = new core.Mouse({
    win: psychoJS.window,
  });
  RestNext.mouseClock = new util.Clock();
  restspace = new visual.ImageStim({
    win : psychoJS.window,
    name : 'restspace', units : undefined, 
    image : 'spasi.jpg', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [(- 0.65), (- 0.3)], 
    draggable: false,
    size : [0.2, 0.2],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  // Initialize components for Routine "fix2"
  fix2Clock = new util.Clock();
  Fix2 = new visual.ShapeStim ({
    win: psychoJS.window, name: 'Fix2', 
    vertices: 'cross', size:[0.5, 0.5],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: 0, 
    interpolate: true, 
  });
  
  Prime2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'Prime2',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: 1.0, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1, -1, -1]),  opacity: undefined,
    depth: -1.0 
  });
  
  // Initialize components for Routine "stimulus2"
  stimulus2Clock = new util.Clock();
  Stimulus2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'Stimulus2',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: 1.0, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1, -1, -1]),  opacity: undefined,
    depth: 0.0 
  });
  
  Next2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'Next2',
    text: 'Tekan tombol <SPASI> untuk melanjutkan',
    font: 'Arial',
    units: undefined, 
    pos: [0, (- 0.4)], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1.0000, -1.0000, -1.0000]),  opacity: undefined,
    depth: -1.0 
  });
  
  SpaceT2 = new core.Mouse({
    win: psychoJS.window,
  });
  SpaceT2.mouseClock = new util.Clock();
  space = new visual.ImageStim({
    win : psychoJS.window,
    name : 'space', units : undefined, 
    image : 'spasi.jpg', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [(- 0.65), (- 0.3)], 
    draggable: false,
    size : [0.2, 0.2],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -3.0 
  });
  // Initialize components for Routine "answer2"
  answer2Clock = new util.Clock();
  Question2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'Question2',
    text: 'Apakah kata dan kalimat berhubungan?\n\nJika IYA tekan tombol KANAN\nJika Tidak tekan tombol KIRI',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1.0000, -1.0000, -1.0000]),  opacity: undefined,
    depth: 0.0 
  });
  
  right = new visual.ImageStim({
    win : psychoJS.window,
    name : 'right', units : undefined, 
    image : 'Kanan.jpg', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0.7, (- 0.3)], 
    draggable: false,
    size : [0.2, 0.2],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  left = new visual.ImageStim({
    win : psychoJS.window,
    name : 'left', units : undefined, 
    image : 'Kiri.jpg', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0.4, (- 0.3)], 
    draggable: false,
    size : [0.2, 0.2],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  AnswerT2 = new core.Mouse({
    win: psychoJS.window,
  });
  AnswerT2.mouseClock = new util.Clock();
  // Initialize components for Routine "End"
  EndClock = new util.Clock();
  Exit = new visual.TextStim({
    win: psychoJS.window,
    name: 'Exit',
    text: 'Mohon tunggu, sedang menyimpan data.',
    font: 'Arial',
    units: 'height', 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: 1.0, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color([-1, -1, -1]),  opacity: undefined,
    depth: 0.0 
  });
  
  // Create some handy timers
  globalClock = new util.Clock();  // to track the time since experiment started
  routineTimer = new util.CountdownTimer();  // to track time remaining of each (non-slip) routine
  
  return Scheduler.Event.NEXT;
}


var t;
var frameN;
var continueRoutine;
var routineForceEnded;
var Instruction1MaxDurationReached;
var gotValidClick;
var Instruction1MaxDuration;
var Instruction1Components;
function Instruction1RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Instruction1' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    Instruction1Clock.reset();
    routineTimer.reset();
    Instruction1MaxDurationReached = false;
    // update component parameters for each repeat
    // setup some python lists for storing info about the nextkey1
    // current position of the mouse:
    nextkey1.x = [];
    nextkey1.y = [];
    nextkey1.leftButton = [];
    nextkey1.midButton = [];
    nextkey1.rightButton = [];
    nextkey1.time = [];
    nextkey1.clicked_name = [];
    gotValidClick = false; // until a click is received
    psychoJS.experiment.addData('Instruction1.started', globalClock.getTime());
    Instruction1MaxDuration = null
    // keep track of which components have finished
    Instruction1Components = [];
    Instruction1Components.push(NextIns1);
    Instruction1Components.push(nextkey1);
    Instruction1Components.push(himbauan);
    Instruction1Components.push(space1);
    
    Instruction1Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


var prevButtonState;
var _mouseButtons;
var _mouseXYs;
function Instruction1RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Instruction1' ---
    // get current time
    t = Instruction1Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *NextIns1* updates
    if (t >= 10 && NextIns1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      NextIns1.tStart = t;  // (not accounting for frame time here)
      NextIns1.frameNStart = frameN;  // exact frame index
      
      NextIns1.setAutoDraw(true);
    }
    
    
    // if NextIns1 is active this frame...
    if (NextIns1.status === PsychoJS.Status.STARTED) {
    }
    
    // *nextkey1* updates
    if (t >= 10 && nextkey1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      nextkey1.tStart = t;  // (not accounting for frame time here)
      nextkey1.frameNStart = frameN;  // exact frame index
      
      nextkey1.status = PsychoJS.Status.STARTED;
      nextkey1.mouseClock.reset();
      prevButtonState = nextkey1.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if nextkey1 is active this frame...
    if (nextkey1.status === PsychoJS.Status.STARTED) {
      _mouseButtons = nextkey1.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          nextkey1.clickableObjects = eval(space1)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(nextkey1.clickableObjects)) {
              nextkey1.clickableObjects = [nextkey1.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of nextkey1.clickableObjects) {
              if (obj.contains(nextkey1)) {
                  gotValidClick = true;
                  nextkey1.clicked_name.push(obj.name);
              }
          }
          if (!gotValidClick) {
              nextkey1.clicked_name.push(null);
          }
          _mouseXYs = nextkey1.getPos();
          nextkey1.x.push(_mouseXYs[0]);
          nextkey1.y.push(_mouseXYs[1]);
          nextkey1.leftButton.push(_mouseButtons[0]);
          nextkey1.midButton.push(_mouseButtons[1]);
          nextkey1.rightButton.push(_mouseButtons[2]);
          nextkey1.time.push(nextkey1.mouseClock.getTime());
          if (gotValidClick === true) { // end routine on response
            continueRoutine = false;
          }
        }
      }
    }
    
    // *himbauan* updates
    if (t >= 0.0 && himbauan.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      himbauan.tStart = t;  // (not accounting for frame time here)
      himbauan.frameNStart = frameN;  // exact frame index
      
      himbauan.setAutoDraw(true);
    }
    
    
    // if himbauan is active this frame...
    if (himbauan.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *space1* updates
    if (t >= 0.0 && space1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      space1.tStart = t;  // (not accounting for frame time here)
      space1.frameNStart = frameN;  // exact frame index
      
      space1.setAutoDraw(true);
    }
    
    
    // if space1 is active this frame...
    if (space1.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    Instruction1Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function Instruction1RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Instruction1' ---
    Instruction1Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('Instruction1.stopped', globalClock.getTime());
    // store data for psychoJS.experiment (ExperimentHandler)
    psychoJS.experiment.addData('nextkey1.x', nextkey1.x);
    psychoJS.experiment.addData('nextkey1.y', nextkey1.y);
    psychoJS.experiment.addData('nextkey1.leftButton', nextkey1.leftButton);
    psychoJS.experiment.addData('nextkey1.midButton', nextkey1.midButton);
    psychoJS.experiment.addData('nextkey1.rightButton', nextkey1.rightButton);
    psychoJS.experiment.addData('nextkey1.time', nextkey1.time);
    psychoJS.experiment.addData('nextkey1.clicked_name', nextkey1.clicked_name);
    
    // the Routine "Instruction1" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var Instruction3MaxDurationReached;
var Instruction3MaxDuration;
var Instruction3Components;
function Instruction3RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Instruction3' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    Instruction3Clock.reset();
    routineTimer.reset();
    Instruction3MaxDurationReached = false;
    // update component parameters for each repeat
    // setup some python lists for storing info about the startpkey
    // current position of the mouse:
    startpkey.x = [];
    startpkey.y = [];
    startpkey.leftButton = [];
    startpkey.midButton = [];
    startpkey.rightButton = [];
    startpkey.time = [];
    startpkey.clicked_name = [];
    gotValidClick = false; // until a click is received
    InsVoice.isFinished = false;
    InsVoice.setValue('InstruksiTes.wav');
    InsVoice.setVolume(1.0);
    psychoJS.experiment.addData('Instruction3.started', globalClock.getTime());
    Instruction3MaxDuration = null
    // keep track of which components have finished
    Instruction3Components = [];
    Instruction3Components.push(StartInsP);
    Instruction3Components.push(AlurTes);
    Instruction3Components.push(InsP);
    Instruction3Components.push(startpkey);
    Instruction3Components.push(left3);
    Instruction3Components.push(right3);
    Instruction3Components.push(InsVoice);
    Instruction3Components.push(space3);
    
    Instruction3Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


var frameRemains;
function Instruction3RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Instruction3' ---
    // get current time
    t = Instruction3Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *StartInsP* updates
    if (t >= 100 && StartInsP.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      StartInsP.tStart = t;  // (not accounting for frame time here)
      StartInsP.frameNStart = frameN;  // exact frame index
      
      StartInsP.setAutoDraw(true);
    }
    
    
    // if StartInsP is active this frame...
    if (StartInsP.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *AlurTes* updates
    if (t >= 0.0 && AlurTes.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      AlurTes.tStart = t;  // (not accounting for frame time here)
      AlurTes.frameNStart = frameN;  // exact frame index
      
      AlurTes.setAutoDraw(true);
    }
    
    
    // if AlurTes is active this frame...
    if (AlurTes.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 91 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (AlurTes.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      AlurTes.tStop = t;  // not accounting for scr refresh
      AlurTes.frameNStop = frameN;  // exact frame index
      // update status
      AlurTes.status = PsychoJS.Status.FINISHED;
      AlurTes.setAutoDraw(false);
    }
    
    
    // *InsP* updates
    if (t >= 92 && InsP.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      InsP.tStart = t;  // (not accounting for frame time here)
      InsP.frameNStart = frameN;  // exact frame index
      
      InsP.setAutoDraw(true);
    }
    
    
    // if InsP is active this frame...
    if (InsP.status === PsychoJS.Status.STARTED) {
    }
    
    // *startpkey* updates
    if (t >= 100 && startpkey.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      startpkey.tStart = t;  // (not accounting for frame time here)
      startpkey.frameNStart = frameN;  // exact frame index
      
      startpkey.status = PsychoJS.Status.STARTED;
      startpkey.mouseClock.reset();
      prevButtonState = startpkey.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if startpkey is active this frame...
    if (startpkey.status === PsychoJS.Status.STARTED) {
      _mouseButtons = startpkey.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          startpkey.clickableObjects = eval(space3)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(startpkey.clickableObjects)) {
              startpkey.clickableObjects = [startpkey.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of startpkey.clickableObjects) {
              if (obj.contains(startpkey)) {
                  gotValidClick = true;
                  startpkey.clicked_name.push(obj.name);
              }
          }
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          startpkey.clickableObjects = eval(space3)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(startpkey.clickableObjects)) {
              startpkey.clickableObjects = [startpkey.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of startpkey.clickableObjects) {
              if (obj.contains(startpkey)) {
                  gotValidClick = true;
                  startpkey.clicked_name.push(obj.name);
              }
          }
          if (gotValidClick === true) { 
            _mouseXYs = startpkey.getPos();
            startpkey.x.push(_mouseXYs[0]);
            startpkey.y.push(_mouseXYs[1]);
            startpkey.leftButton.push(_mouseButtons[0]);
            startpkey.midButton.push(_mouseButtons[1]);
            startpkey.rightButton.push(_mouseButtons[2]);
            startpkey.time.push(startpkey.mouseClock.getTime());
          }
          if (gotValidClick === true) { // end routine on response
            continueRoutine = false;
          }
        }
      }
    }
    
    // *left3* updates
    if (t >= 0.0 && left3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      left3.tStart = t;  // (not accounting for frame time here)
      left3.frameNStart = frameN;  // exact frame index
      
      left3.setAutoDraw(true);
    }
    
    
    // if left3 is active this frame...
    if (left3.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *right3* updates
    if (t >= 0.0 && right3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      right3.tStart = t;  // (not accounting for frame time here)
      right3.frameNStart = frameN;  // exact frame index
      
      right3.setAutoDraw(true);
    }
    
    
    // if right3 is active this frame...
    if (right3.status === PsychoJS.Status.STARTED) {
    }
    
    if (InsVoice.status === STARTED) {
        InsVoice.isPlaying = true;
        if (t >= (InsVoice.getDuration() + InsVoice.tStart)) {
            InsVoice.isFinished = true;
        }
    }
    // start/stop InsVoice
    if (t >= 0.0 && InsVoice.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      InsVoice.tStart = t;  // (not accounting for frame time here)
      InsVoice.frameNStart = frameN;  // exact frame index
      
      psychoJS.window.callOnFlip(function(){ InsVoice.play(); });  // screen flip
      InsVoice.status = PsychoJS.Status.STARTED;
    }
    if (InsVoice.status === PsychoJS.Status.STARTED && Boolean(false) || InsVoice.isFinished) {
      // keep track of stop time/frame for later
      InsVoice.tStop = t;  // not accounting for scr refresh
      InsVoice.frameNStop = frameN;  // exact frame index
      // update status
      InsVoice.status = PsychoJS.Status.FINISHED;
      // stop playback
      InsVoice.stop();
    }
    
    // *space3* updates
    if (t >= 0.0 && space3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      space3.tStart = t;  // (not accounting for frame time here)
      space3.frameNStart = frameN;  // exact frame index
      
      space3.setAutoDraw(true);
    }
    
    
    // if space3 is active this frame...
    if (space3.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    Instruction3Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function Instruction3RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Instruction3' ---
    Instruction3Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('Instruction3.stopped', globalClock.getTime());
    // store data for psychoJS.experiment (ExperimentHandler)
    psychoJS.experiment.addData('startpkey.x', startpkey.x);
    psychoJS.experiment.addData('startpkey.y', startpkey.y);
    psychoJS.experiment.addData('startpkey.leftButton', startpkey.leftButton);
    psychoJS.experiment.addData('startpkey.midButton', startpkey.midButton);
    psychoJS.experiment.addData('startpkey.rightButton', startpkey.rightButton);
    psychoJS.experiment.addData('startpkey.time', startpkey.time);
    psychoJS.experiment.addData('startpkey.clicked_name', startpkey.clicked_name);
    
    InsVoice.stop();  // ensure sound has stopped at end of Routine
    // the Routine "Instruction3" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var Ptrials;
function PtrialsLoopBegin(PtrialsLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    Ptrials = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'Ptrials.xlsx',
      seed: undefined, name: 'Ptrials'
    });
    psychoJS.experiment.addLoop(Ptrials); // add the loop to the experiment
    currentLoop = Ptrials;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    Ptrials.forEach(function() {
      snapshot = Ptrials.getSnapshot();
    
      PtrialsLoopScheduler.add(importConditions(snapshot));
      PtrialsLoopScheduler.add(PfixRoutineBegin(snapshot));
      PtrialsLoopScheduler.add(PfixRoutineEachFrame());
      PtrialsLoopScheduler.add(PfixRoutineEnd(snapshot));
      PtrialsLoopScheduler.add(PstimuliRoutineBegin(snapshot));
      PtrialsLoopScheduler.add(PstimuliRoutineEachFrame());
      PtrialsLoopScheduler.add(PstimuliRoutineEnd(snapshot));
      PtrialsLoopScheduler.add(PanswerRoutineBegin(snapshot));
      PtrialsLoopScheduler.add(PanswerRoutineEachFrame());
      PtrialsLoopScheduler.add(PanswerRoutineEnd(snapshot));
      PtrialsLoopScheduler.add(PtrialsLoopEndIteration(PtrialsLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function PtrialsLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(Ptrials);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function PtrialsLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var Trials1;
function Trials1LoopBegin(Trials1LoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    Trials1 = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'TrialsSoc.xlsx',
      seed: undefined, name: 'Trials1'
    });
    psychoJS.experiment.addLoop(Trials1); // add the loop to the experiment
    currentLoop = Trials1;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    Trials1.forEach(function() {
      snapshot = Trials1.getSnapshot();
    
      Trials1LoopScheduler.add(importConditions(snapshot));
      Trials1LoopScheduler.add(fix1RoutineBegin(snapshot));
      Trials1LoopScheduler.add(fix1RoutineEachFrame());
      Trials1LoopScheduler.add(fix1RoutineEnd(snapshot));
      Trials1LoopScheduler.add(stimuli1RoutineBegin(snapshot));
      Trials1LoopScheduler.add(stimuli1RoutineEachFrame());
      Trials1LoopScheduler.add(stimuli1RoutineEnd(snapshot));
      Trials1LoopScheduler.add(answer1RoutineBegin(snapshot));
      Trials1LoopScheduler.add(answer1RoutineEachFrame());
      Trials1LoopScheduler.add(answer1RoutineEnd(snapshot));
      Trials1LoopScheduler.add(Trials1LoopEndIteration(Trials1LoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function Trials1LoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(Trials1);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function Trials1LoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var Trials2;
function Trials2LoopBegin(Trials2LoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    Trials2 = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'TrialsNonSoc.xlsx',
      seed: undefined, name: 'Trials2'
    });
    psychoJS.experiment.addLoop(Trials2); // add the loop to the experiment
    currentLoop = Trials2;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    Trials2.forEach(function() {
      snapshot = Trials2.getSnapshot();
    
      Trials2LoopScheduler.add(importConditions(snapshot));
      Trials2LoopScheduler.add(fix2RoutineBegin(snapshot));
      Trials2LoopScheduler.add(fix2RoutineEachFrame());
      Trials2LoopScheduler.add(fix2RoutineEnd(snapshot));
      Trials2LoopScheduler.add(stimulus2RoutineBegin(snapshot));
      Trials2LoopScheduler.add(stimulus2RoutineEachFrame());
      Trials2LoopScheduler.add(stimulus2RoutineEnd(snapshot));
      Trials2LoopScheduler.add(answer2RoutineBegin(snapshot));
      Trials2LoopScheduler.add(answer2RoutineEachFrame());
      Trials2LoopScheduler.add(answer2RoutineEnd(snapshot));
      Trials2LoopScheduler.add(Trials2LoopEndIteration(Trials2LoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function Trials2LoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(Trials2);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function Trials2LoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var PfixMaxDurationReached;
var PfixMaxDuration;
var PfixComponents;
function PfixRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Pfix' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    PfixClock.reset(routineTimer.getTime());
    routineTimer.add(1.250000);
    PfixMaxDurationReached = false;
    // update component parameters for each repeat
    PPrime.setText(Pprime);
    Fokus.isFinished = false;
    Fokus.setValue('Fokus.wav');
    Fokus.secs=1.25;
    Fokus.setVolume(1.0);
    psychoJS.experiment.addData('Pfix.started', globalClock.getTime());
    PfixMaxDuration = null
    // keep track of which components have finished
    PfixComponents = [];
    PfixComponents.push(PFix);
    PfixComponents.push(PPrime);
    PfixComponents.push(Fokus);
    
    PfixComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function PfixRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Pfix' ---
    // get current time
    t = PfixClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *PFix* updates
    if (t >= 0.0 && PFix.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      PFix.tStart = t;  // (not accounting for frame time here)
      PFix.frameNStart = frameN;  // exact frame index
      
      PFix.setAutoDraw(true);
    }
    
    
    // if PFix is active this frame...
    if (PFix.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (PFix.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      PFix.tStop = t;  // not accounting for scr refresh
      PFix.frameNStop = frameN;  // exact frame index
      // update status
      PFix.status = PsychoJS.Status.FINISHED;
      PFix.setAutoDraw(false);
    }
    
    
    // *PPrime* updates
    if (t >= 0.5 && PPrime.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      PPrime.tStart = t;  // (not accounting for frame time here)
      PPrime.frameNStart = frameN;  // exact frame index
      
      PPrime.setAutoDraw(true);
    }
    
    
    // if PPrime is active this frame...
    if (PPrime.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.5 + 0.75 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (PPrime.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      PPrime.tStop = t;  // not accounting for scr refresh
      PPrime.frameNStop = frameN;  // exact frame index
      // update status
      PPrime.status = PsychoJS.Status.FINISHED;
      PPrime.setAutoDraw(false);
    }
    
    if (Fokus.status === STARTED) {
        Fokus.isPlaying = true;
        if (t >= (Fokus.getDuration() + Fokus.tStart)) {
            Fokus.isFinished = true;
        }
    }
    // start/stop Fokus
    if (t >= 0 && Fokus.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Fokus.tStart = t;  // (not accounting for frame time here)
      Fokus.frameNStart = frameN;  // exact frame index
      
      psychoJS.window.callOnFlip(function(){ Fokus.play(); });  // screen flip
      Fokus.status = PsychoJS.Status.STARTED;
    }
    frameRemains = 0 + 1.25 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (Fokus.status === PsychoJS.Status.STARTED && t >= frameRemains || Fokus.isFinished) {
      // keep track of stop time/frame for later
      Fokus.tStop = t;  // not accounting for scr refresh
      Fokus.frameNStop = frameN;  // exact frame index
      // update status
      Fokus.status = PsychoJS.Status.FINISHED;
      // stop playback
      Fokus.stop();
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    PfixComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function PfixRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Pfix' ---
    PfixComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('Pfix.stopped', globalClock.getTime());
    Fokus.stop();  // ensure sound has stopped at end of Routine
    if (routineForceEnded) {
        routineTimer.reset();} else if (PfixMaxDurationReached) {
        PfixClock.add(PfixMaxDuration);
    } else {
        PfixClock.add(1.250000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var PstimuliMaxDurationReached;
var PstimuliMaxDuration;
var PstimuliComponents;
function PstimuliRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Pstimuli' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    PstimuliClock.reset();
    routineTimer.reset();
    PstimuliMaxDurationReached = false;
    // update component parameters for each repeat
    PStimulus.setText(Pstimulus);
    TekanSpasi.isFinished = false;
    TekanSpasi.setValue('Tekan spasi.wav');
    TekanSpasi.setVolume(1.0);
    // setup some python lists for storing info about the pnextkey
    // current position of the mouse:
    pnextkey.x = [];
    pnextkey.y = [];
    pnextkey.leftButton = [];
    pnextkey.midButton = [];
    pnextkey.rightButton = [];
    pnextkey.time = [];
    pnextkey.clicked_name = [];
    gotValidClick = false; // until a click is received
    psychoJS.experiment.addData('Pstimuli.started', globalClock.getTime());
    PstimuliMaxDuration = null
    // keep track of which components have finished
    PstimuliComponents = [];
    PstimuliComponents.push(PStimulus);
    PstimuliComponents.push(PNext);
    PstimuliComponents.push(TekanSpasi);
    PstimuliComponents.push(pnextkey);
    PstimuliComponents.push(pspace);
    
    PstimuliComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function PstimuliRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Pstimuli' ---
    // get current time
    t = PstimuliClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *PStimulus* updates
    if (t >= 0.0 && PStimulus.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      PStimulus.tStart = t;  // (not accounting for frame time here)
      PStimulus.frameNStart = frameN;  // exact frame index
      
      PStimulus.setAutoDraw(true);
    }
    
    
    // if PStimulus is active this frame...
    if (PStimulus.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *PNext* updates
    if (t >= 0.0 && PNext.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      PNext.tStart = t;  // (not accounting for frame time here)
      PNext.frameNStart = frameN;  // exact frame index
      
      PNext.setAutoDraw(true);
    }
    
    
    // if PNext is active this frame...
    if (PNext.status === PsychoJS.Status.STARTED) {
    }
    
    if (TekanSpasi.status === STARTED) {
        TekanSpasi.isPlaying = true;
        if (t >= (TekanSpasi.getDuration() + TekanSpasi.tStart)) {
            TekanSpasi.isFinished = true;
        }
    }
    // start/stop TekanSpasi
    if (t >= 0.0 && TekanSpasi.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      TekanSpasi.tStart = t;  // (not accounting for frame time here)
      TekanSpasi.frameNStart = frameN;  // exact frame index
      
      psychoJS.window.callOnFlip(function(){ TekanSpasi.play(); });  // screen flip
      TekanSpasi.status = PsychoJS.Status.STARTED;
    }
    if (TekanSpasi.status === PsychoJS.Status.STARTED && Boolean(false) || TekanSpasi.isFinished) {
      // keep track of stop time/frame for later
      TekanSpasi.tStop = t;  // not accounting for scr refresh
      TekanSpasi.frameNStop = frameN;  // exact frame index
      // update status
      TekanSpasi.status = PsychoJS.Status.FINISHED;
      // stop playback
      TekanSpasi.stop();
    }
    // *pnextkey* updates
    if (t >= 0.0 && pnextkey.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      pnextkey.tStart = t;  // (not accounting for frame time here)
      pnextkey.frameNStart = frameN;  // exact frame index
      
      pnextkey.status = PsychoJS.Status.STARTED;
      pnextkey.mouseClock.reset();
      prevButtonState = pnextkey.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if pnextkey is active this frame...
    if (pnextkey.status === PsychoJS.Status.STARTED) {
      _mouseButtons = pnextkey.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          pnextkey.clickableObjects = eval(pspace)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(pnextkey.clickableObjects)) {
              pnextkey.clickableObjects = [pnextkey.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of pnextkey.clickableObjects) {
              if (obj.contains(pnextkey)) {
                  gotValidClick = true;
                  pnextkey.clicked_name.push(obj.name);
              }
          }
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          pnextkey.clickableObjects = eval(pspace)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(pnextkey.clickableObjects)) {
              pnextkey.clickableObjects = [pnextkey.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of pnextkey.clickableObjects) {
              if (obj.contains(pnextkey)) {
                  gotValidClick = true;
                  pnextkey.clicked_name.push(obj.name);
              }
          }
          if (gotValidClick === true) { 
            _mouseXYs = pnextkey.getPos();
            pnextkey.x.push(_mouseXYs[0]);
            pnextkey.y.push(_mouseXYs[1]);
            pnextkey.leftButton.push(_mouseButtons[0]);
            pnextkey.midButton.push(_mouseButtons[1]);
            pnextkey.rightButton.push(_mouseButtons[2]);
            pnextkey.time.push(pnextkey.mouseClock.getTime());
          }
          if (gotValidClick === true) { // end routine on response
            continueRoutine = false;
          }
        }
      }
    }
    
    // *pspace* updates
    if (t >= 0.0 && pspace.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      pspace.tStart = t;  // (not accounting for frame time here)
      pspace.frameNStart = frameN;  // exact frame index
      
      pspace.setAutoDraw(true);
    }
    
    
    // if pspace is active this frame...
    if (pspace.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    PstimuliComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function PstimuliRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Pstimuli' ---
    PstimuliComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('Pstimuli.stopped', globalClock.getTime());
    TekanSpasi.stop();  // ensure sound has stopped at end of Routine
    // store data for psychoJS.experiment (ExperimentHandler)
    psychoJS.experiment.addData('pnextkey.x', pnextkey.x);
    psychoJS.experiment.addData('pnextkey.y', pnextkey.y);
    psychoJS.experiment.addData('pnextkey.leftButton', pnextkey.leftButton);
    psychoJS.experiment.addData('pnextkey.midButton', pnextkey.midButton);
    psychoJS.experiment.addData('pnextkey.rightButton', pnextkey.rightButton);
    psychoJS.experiment.addData('pnextkey.time', pnextkey.time);
    psychoJS.experiment.addData('pnextkey.clicked_name', pnextkey.clicked_name);
    
    // the Routine "Pstimuli" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var PanswerMaxDurationReached;
var PanswerMaxDuration;
var PanswerComponents;
function PanswerRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'Panswer' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    PanswerClock.reset();
    routineTimer.reset();
    PanswerMaxDurationReached = false;
    // update component parameters for each repeat
    BerikanJawaban.isFinished = false;
    BerikanJawaban.setValue('Berikan Jawaban.wav');
    BerikanJawaban.setVolume(1.0);
    // setup some python lists for storing info about the panswer
    // current position of the mouse:
    panswer.x = [];
    panswer.y = [];
    panswer.leftButton = [];
    panswer.midButton = [];
    panswer.rightButton = [];
    panswer.time = [];
    panswer.clicked_name = [];
    gotValidClick = false; // until a click is received
    psychoJS.experiment.addData('Panswer.started', globalClock.getTime());
    PanswerMaxDuration = null
    // keep track of which components have finished
    PanswerComponents = [];
    PanswerComponents.push(PQuestion);
    PanswerComponents.push(BerikanJawaban);
    PanswerComponents.push(panswer);
    PanswerComponents.push(pleft);
    PanswerComponents.push(pright);
    
    PanswerComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function PanswerRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'Panswer' ---
    // get current time
    t = PanswerClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *PQuestion* updates
    if (t >= 0.0 && PQuestion.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      PQuestion.tStart = t;  // (not accounting for frame time here)
      PQuestion.frameNStart = frameN;  // exact frame index
      
      PQuestion.setAutoDraw(true);
    }
    
    
    // if PQuestion is active this frame...
    if (PQuestion.status === PsychoJS.Status.STARTED) {
    }
    
    if (BerikanJawaban.status === STARTED) {
        BerikanJawaban.isPlaying = true;
        if (t >= (BerikanJawaban.getDuration() + BerikanJawaban.tStart)) {
            BerikanJawaban.isFinished = true;
        }
    }
    // start/stop BerikanJawaban
    if (t >= 0.0 && BerikanJawaban.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      BerikanJawaban.tStart = t;  // (not accounting for frame time here)
      BerikanJawaban.frameNStart = frameN;  // exact frame index
      
      psychoJS.window.callOnFlip(function(){ BerikanJawaban.play(); });  // screen flip
      BerikanJawaban.status = PsychoJS.Status.STARTED;
    }
    if (BerikanJawaban.status === PsychoJS.Status.STARTED && Boolean(false) || BerikanJawaban.isFinished) {
      // keep track of stop time/frame for later
      BerikanJawaban.tStop = t;  // not accounting for scr refresh
      BerikanJawaban.frameNStop = frameN;  // exact frame index
      // update status
      BerikanJawaban.status = PsychoJS.Status.FINISHED;
      // stop playback
      BerikanJawaban.stop();
    }
    // *panswer* updates
    if (t >= 0.0 && panswer.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      panswer.tStart = t;  // (not accounting for frame time here)
      panswer.frameNStart = frameN;  // exact frame index
      
      panswer.status = PsychoJS.Status.STARTED;
      panswer.mouseClock.reset();
      prevButtonState = panswer.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if panswer is active this frame...
    if (panswer.status === PsychoJS.Status.STARTED) {
      _mouseButtons = panswer.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          panswer.clickableObjects = eval([pright, pleft])
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(panswer.clickableObjects)) {
              panswer.clickableObjects = [panswer.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of panswer.clickableObjects) {
              if (obj.contains(panswer)) {
                  gotValidClick = true;
                  panswer.clicked_name.push(obj.name);
              }
          }
          if (!gotValidClick) {
              panswer.clicked_name.push(null);
          }
          _mouseXYs = panswer.getPos();
          panswer.x.push(_mouseXYs[0]);
          panswer.y.push(_mouseXYs[1]);
          panswer.leftButton.push(_mouseButtons[0]);
          panswer.midButton.push(_mouseButtons[1]);
          panswer.rightButton.push(_mouseButtons[2]);
          panswer.time.push(panswer.mouseClock.getTime());
          if (gotValidClick === true) { // end routine on response
            continueRoutine = false;
          }
        }
      }
    }
    
    // *pleft* updates
    if (t >= 0.0 && pleft.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      pleft.tStart = t;  // (not accounting for frame time here)
      pleft.frameNStart = frameN;  // exact frame index
      
      pleft.setAutoDraw(true);
    }
    
    
    // if pleft is active this frame...
    if (pleft.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *pright* updates
    if (t >= 0.0 && pright.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      pright.tStart = t;  // (not accounting for frame time here)
      pright.frameNStart = frameN;  // exact frame index
      
      pright.setAutoDraw(true);
    }
    
    
    // if pright is active this frame...
    if (pright.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    PanswerComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function PanswerRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'Panswer' ---
    PanswerComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('Panswer.stopped', globalClock.getTime());
    BerikanJawaban.stop();  // ensure sound has stopped at end of Routine
    // store data for psychoJS.experiment (ExperimentHandler)
    psychoJS.experiment.addData('panswer.x', panswer.x);
    psychoJS.experiment.addData('panswer.y', panswer.y);
    psychoJS.experiment.addData('panswer.leftButton', panswer.leftButton);
    psychoJS.experiment.addData('panswer.midButton', panswer.midButton);
    psychoJS.experiment.addData('panswer.rightButton', panswer.rightButton);
    psychoJS.experiment.addData('panswer.time', panswer.time);
    psychoJS.experiment.addData('panswer.clicked_name', panswer.clicked_name);
    
    // the Routine "Panswer" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var StartInstructionMaxDurationReached;
var StartInstructionMaxDuration;
var StartInstructionComponents;
function StartInstructionRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'StartInstruction' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    StartInstructionClock.reset();
    routineTimer.reset();
    StartInstructionMaxDurationReached = false;
    // update component parameters for each repeat
    // setup some python lists for storing info about the starttrialkey
    // current position of the mouse:
    starttrialkey.x = [];
    starttrialkey.y = [];
    starttrialkey.leftButton = [];
    starttrialkey.midButton = [];
    starttrialkey.rightButton = [];
    starttrialkey.time = [];
    starttrialkey.clicked_name = [];
    gotValidClick = false; // until a click is received
    startsound.isFinished = false;
    startsound.setValue('InstruksiMulai.wav');
    startsound.setVolume(1.0);
    psychoJS.experiment.addData('StartInstruction.started', globalClock.getTime());
    StartInstructionMaxDuration = null
    // keep track of which components have finished
    StartInstructionComponents = [];
    StartInstructionComponents.push(StartTrial);
    StartInstructionComponents.push(StartTrialIns1);
    StartInstructionComponents.push(starttrialkey);
    StartInstructionComponents.push(startsound);
    StartInstructionComponents.push(startspace);
    
    StartInstructionComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function StartInstructionRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'StartInstruction' ---
    // get current time
    t = StartInstructionClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *StartTrial* updates
    if (t >= 0.0 && StartTrial.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      StartTrial.tStart = t;  // (not accounting for frame time here)
      StartTrial.frameNStart = frameN;  // exact frame index
      
      StartTrial.setAutoDraw(true);
    }
    
    
    // if StartTrial is active this frame...
    if (StartTrial.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *StartTrialIns1* updates
    if (t >= 47 && StartTrialIns1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      StartTrialIns1.tStart = t;  // (not accounting for frame time here)
      StartTrialIns1.frameNStart = frameN;  // exact frame index
      
      StartTrialIns1.setAutoDraw(true);
    }
    
    
    // if StartTrialIns1 is active this frame...
    if (StartTrialIns1.status === PsychoJS.Status.STARTED) {
    }
    
    // *starttrialkey* updates
    if (t >= 47 && starttrialkey.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      starttrialkey.tStart = t;  // (not accounting for frame time here)
      starttrialkey.frameNStart = frameN;  // exact frame index
      
      starttrialkey.status = PsychoJS.Status.STARTED;
      starttrialkey.mouseClock.reset();
      prevButtonState = starttrialkey.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if starttrialkey is active this frame...
    if (starttrialkey.status === PsychoJS.Status.STARTED) {
      _mouseButtons = starttrialkey.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          starttrialkey.clickableObjects = eval(startspace)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(starttrialkey.clickableObjects)) {
              starttrialkey.clickableObjects = [starttrialkey.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of starttrialkey.clickableObjects) {
              if (obj.contains(starttrialkey)) {
                  gotValidClick = true;
                  starttrialkey.clicked_name.push(obj.name);
              }
          }
          if (!gotValidClick) {
              starttrialkey.clicked_name.push(null);
          }
          _mouseXYs = starttrialkey.getPos();
          starttrialkey.x.push(_mouseXYs[0]);
          starttrialkey.y.push(_mouseXYs[1]);
          starttrialkey.leftButton.push(_mouseButtons[0]);
          starttrialkey.midButton.push(_mouseButtons[1]);
          starttrialkey.rightButton.push(_mouseButtons[2]);
          starttrialkey.time.push(starttrialkey.mouseClock.getTime());
          if (gotValidClick === true) { // end routine on response
            continueRoutine = false;
          }
        }
      }
    }
    if (startsound.status === STARTED) {
        startsound.isPlaying = true;
        if (t >= (startsound.getDuration() + startsound.tStart)) {
            startsound.isFinished = true;
        }
    }
    // start/stop startsound
    if (t >= 0.0 && startsound.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      startsound.tStart = t;  // (not accounting for frame time here)
      startsound.frameNStart = frameN;  // exact frame index
      
      psychoJS.window.callOnFlip(function(){ startsound.play(); });  // screen flip
      startsound.status = PsychoJS.Status.STARTED;
    }
    if (startsound.status === PsychoJS.Status.STARTED && Boolean(false) || startsound.isFinished) {
      // keep track of stop time/frame for later
      startsound.tStop = t;  // not accounting for scr refresh
      startsound.frameNStop = frameN;  // exact frame index
      // update status
      startsound.status = PsychoJS.Status.FINISHED;
      // stop playback
      startsound.stop();
    }
    
    // *startspace* updates
    if (t >= 0.0 && startspace.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      startspace.tStart = t;  // (not accounting for frame time here)
      startspace.frameNStart = frameN;  // exact frame index
      
      startspace.setAutoDraw(true);
    }
    
    
    // if startspace is active this frame...
    if (startspace.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    StartInstructionComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function StartInstructionRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'StartInstruction' ---
    StartInstructionComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('StartInstruction.stopped', globalClock.getTime());
    // store data for psychoJS.experiment (ExperimentHandler)
    psychoJS.experiment.addData('starttrialkey.x', starttrialkey.x);
    psychoJS.experiment.addData('starttrialkey.y', starttrialkey.y);
    psychoJS.experiment.addData('starttrialkey.leftButton', starttrialkey.leftButton);
    psychoJS.experiment.addData('starttrialkey.midButton', starttrialkey.midButton);
    psychoJS.experiment.addData('starttrialkey.rightButton', starttrialkey.rightButton);
    psychoJS.experiment.addData('starttrialkey.time', starttrialkey.time);
    psychoJS.experiment.addData('starttrialkey.clicked_name', starttrialkey.clicked_name);
    
    startsound.stop();  // ensure sound has stopped at end of Routine
    // the Routine "StartInstruction" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var fix1MaxDurationReached;
var fix1MaxDuration;
var fix1Components;
function fix1RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'fix1' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    fix1Clock.reset(routineTimer.getTime());
    routineTimer.add(1.250000);
    fix1MaxDurationReached = false;
    // update component parameters for each repeat
    Prime1.setText(prime1);
    psychoJS.experiment.addData('fix1.started', globalClock.getTime());
    fix1MaxDuration = null
    // keep track of which components have finished
    fix1Components = [];
    fix1Components.push(Fixcross1);
    fix1Components.push(Prime1);
    
    fix1Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function fix1RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'fix1' ---
    // get current time
    t = fix1Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *Fixcross1* updates
    if (t >= 0.0 && Fixcross1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Fixcross1.tStart = t;  // (not accounting for frame time here)
      Fixcross1.frameNStart = frameN;  // exact frame index
      
      Fixcross1.setAutoDraw(true);
    }
    
    
    // if Fixcross1 is active this frame...
    if (Fixcross1.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (Fixcross1.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      Fixcross1.tStop = t;  // not accounting for scr refresh
      Fixcross1.frameNStop = frameN;  // exact frame index
      // update status
      Fixcross1.status = PsychoJS.Status.FINISHED;
      Fixcross1.setAutoDraw(false);
    }
    
    
    // *Prime1* updates
    if (t >= 0.5 && Prime1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Prime1.tStart = t;  // (not accounting for frame time here)
      Prime1.frameNStart = frameN;  // exact frame index
      
      Prime1.setAutoDraw(true);
    }
    
    
    // if Prime1 is active this frame...
    if (Prime1.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.5 + 0.75 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (Prime1.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      Prime1.tStop = t;  // not accounting for scr refresh
      Prime1.frameNStop = frameN;  // exact frame index
      // update status
      Prime1.status = PsychoJS.Status.FINISHED;
      Prime1.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    fix1Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function fix1RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'fix1' ---
    fix1Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('fix1.stopped', globalClock.getTime());
    if (routineForceEnded) {
        routineTimer.reset();} else if (fix1MaxDurationReached) {
        fix1Clock.add(fix1MaxDuration);
    } else {
        fix1Clock.add(1.250000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var stimuli1MaxDurationReached;
var stimuli1MaxDuration;
var stimuli1Components;
function stimuli1RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'stimuli1' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    stimuli1Clock.reset();
    routineTimer.reset();
    stimuli1MaxDurationReached = false;
    // update component parameters for each repeat
    Stimuli1.setText(stimulus1);
    // setup some python lists for storing info about the SpaceT1
    // current position of the mouse:
    SpaceT1.x = [];
    SpaceT1.y = [];
    SpaceT1.leftButton = [];
    SpaceT1.midButton = [];
    SpaceT1.rightButton = [];
    SpaceT1.time = [];
    SpaceT1.clicked_name = [];
    gotValidClick = false; // until a click is received
    psychoJS.experiment.addData('stimuli1.started', globalClock.getTime());
    stimuli1MaxDuration = null
    // keep track of which components have finished
    stimuli1Components = [];
    stimuli1Components.push(Stimuli1);
    stimuli1Components.push(Next1);
    stimuli1Components.push(SpaceT1);
    stimuli1Components.push(Space);
    
    stimuli1Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function stimuli1RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'stimuli1' ---
    // get current time
    t = stimuli1Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *Stimuli1* updates
    if (t >= 0 && Stimuli1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Stimuli1.tStart = t;  // (not accounting for frame time here)
      Stimuli1.frameNStart = frameN;  // exact frame index
      
      Stimuli1.setAutoDraw(true);
    }
    
    
    // if Stimuli1 is active this frame...
    if (Stimuli1.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *Next1* updates
    if (t >= 0.0 && Next1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Next1.tStart = t;  // (not accounting for frame time here)
      Next1.frameNStart = frameN;  // exact frame index
      
      Next1.setAutoDraw(true);
    }
    
    
    // if Next1 is active this frame...
    if (Next1.status === PsychoJS.Status.STARTED) {
    }
    
    // *SpaceT1* updates
    if (t >= 0.0 && SpaceT1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      SpaceT1.tStart = t;  // (not accounting for frame time here)
      SpaceT1.frameNStart = frameN;  // exact frame index
      
      SpaceT1.status = PsychoJS.Status.STARTED;
      SpaceT1.mouseClock.reset();
      prevButtonState = SpaceT1.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if SpaceT1 is active this frame...
    if (SpaceT1.status === PsychoJS.Status.STARTED) {
      _mouseButtons = SpaceT1.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          SpaceT1.clickableObjects = eval(Space)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(SpaceT1.clickableObjects)) {
              SpaceT1.clickableObjects = [SpaceT1.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of SpaceT1.clickableObjects) {
              if (obj.contains(SpaceT1)) {
                  gotValidClick = true;
                  SpaceT1.clicked_name.push(obj.name);
              }
          }
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          SpaceT1.clickableObjects = eval(Space)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(SpaceT1.clickableObjects)) {
              SpaceT1.clickableObjects = [SpaceT1.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of SpaceT1.clickableObjects) {
              if (obj.contains(SpaceT1)) {
                  gotValidClick = true;
                  SpaceT1.clicked_name.push(obj.name);
              }
          }
          if (gotValidClick === true) { 
            _mouseXYs = SpaceT1.getPos();
            SpaceT1.x.push(_mouseXYs[0]);
            SpaceT1.y.push(_mouseXYs[1]);
            SpaceT1.leftButton.push(_mouseButtons[0]);
            SpaceT1.midButton.push(_mouseButtons[1]);
            SpaceT1.rightButton.push(_mouseButtons[2]);
            SpaceT1.time.push(SpaceT1.mouseClock.getTime());
          }
          if (gotValidClick === true) { // end routine on response
            continueRoutine = false;
          }
        }
      }
    }
    
    // *Space* updates
    if (t >= 0.0 && Space.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Space.tStart = t;  // (not accounting for frame time here)
      Space.frameNStart = frameN;  // exact frame index
      
      Space.setAutoDraw(true);
    }
    
    
    // if Space is active this frame...
    if (Space.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    stimuli1Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function stimuli1RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'stimuli1' ---
    stimuli1Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('stimuli1.stopped', globalClock.getTime());
    // store data for psychoJS.experiment (ExperimentHandler)
    psychoJS.experiment.addData('SpaceT1.x', SpaceT1.x);
    psychoJS.experiment.addData('SpaceT1.y', SpaceT1.y);
    psychoJS.experiment.addData('SpaceT1.leftButton', SpaceT1.leftButton);
    psychoJS.experiment.addData('SpaceT1.midButton', SpaceT1.midButton);
    psychoJS.experiment.addData('SpaceT1.rightButton', SpaceT1.rightButton);
    psychoJS.experiment.addData('SpaceT1.time', SpaceT1.time);
    psychoJS.experiment.addData('SpaceT1.clicked_name', SpaceT1.clicked_name);
    
    // the Routine "stimuli1" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var answer1MaxDurationReached;
var answer1MaxDuration;
var answer1Components;
function answer1RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'answer1' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    answer1Clock.reset();
    routineTimer.reset();
    answer1MaxDurationReached = false;
    // update component parameters for each repeat
    // setup some python lists for storing info about the AnswerT1
    // current position of the mouse:
    AnswerT1.x = [];
    AnswerT1.y = [];
    AnswerT1.leftButton = [];
    AnswerT1.midButton = [];
    AnswerT1.rightButton = [];
    AnswerT1.time = [];
    AnswerT1.clicked_name = [];
    gotValidClick = false; // until a click is received
    psychoJS.experiment.addData('answer1.started', globalClock.getTime());
    answer1MaxDuration = null
    // keep track of which components have finished
    answer1Components = [];
    answer1Components.push(Question1);
    answer1Components.push(Right);
    answer1Components.push(Left);
    answer1Components.push(AnswerT1);
    
    answer1Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function answer1RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'answer1' ---
    // get current time
    t = answer1Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *Question1* updates
    if (t >= 0.0 && Question1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Question1.tStart = t;  // (not accounting for frame time here)
      Question1.frameNStart = frameN;  // exact frame index
      
      Question1.setAutoDraw(true);
    }
    
    
    // if Question1 is active this frame...
    if (Question1.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *Right* updates
    if (t >= 0.0 && Right.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Right.tStart = t;  // (not accounting for frame time here)
      Right.frameNStart = frameN;  // exact frame index
      
      Right.setAutoDraw(true);
    }
    
    
    // if Right is active this frame...
    if (Right.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *Left* updates
    if (t >= 0.0 && Left.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Left.tStart = t;  // (not accounting for frame time here)
      Left.frameNStart = frameN;  // exact frame index
      
      Left.setAutoDraw(true);
    }
    
    
    // if Left is active this frame...
    if (Left.status === PsychoJS.Status.STARTED) {
    }
    
    // *AnswerT1* updates
    if (t >= 0.0 && AnswerT1.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      AnswerT1.tStart = t;  // (not accounting for frame time here)
      AnswerT1.frameNStart = frameN;  // exact frame index
      
      AnswerT1.status = PsychoJS.Status.STARTED;
      AnswerT1.mouseClock.reset();
      prevButtonState = AnswerT1.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if AnswerT1 is active this frame...
    if (AnswerT1.status === PsychoJS.Status.STARTED) {
      _mouseButtons = AnswerT1.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          AnswerT1.clickableObjects = eval([Right, Left])
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(AnswerT1.clickableObjects)) {
              AnswerT1.clickableObjects = [AnswerT1.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of AnswerT1.clickableObjects) {
              if (obj.contains(AnswerT1)) {
                  gotValidClick = true;
                  AnswerT1.clicked_name.push(obj.name);
              }
          }
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          AnswerT1.clickableObjects = eval([Right, Left])
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(AnswerT1.clickableObjects)) {
              AnswerT1.clickableObjects = [AnswerT1.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of AnswerT1.clickableObjects) {
              if (obj.contains(AnswerT1)) {
                  gotValidClick = true;
                  AnswerT1.clicked_name.push(obj.name);
              }
          }
          if (gotValidClick === true) { 
            _mouseXYs = AnswerT1.getPos();
            AnswerT1.x.push(_mouseXYs[0]);
            AnswerT1.y.push(_mouseXYs[1]);
            AnswerT1.leftButton.push(_mouseButtons[0]);
            AnswerT1.midButton.push(_mouseButtons[1]);
            AnswerT1.rightButton.push(_mouseButtons[2]);
            AnswerT1.time.push(AnswerT1.mouseClock.getTime());
          }
          if (gotValidClick === true) { // end routine on response
            continueRoutine = false;
          }
        }
      }
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    answer1Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function answer1RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'answer1' ---
    answer1Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('answer1.stopped', globalClock.getTime());
    // store data for psychoJS.experiment (ExperimentHandler)
    psychoJS.experiment.addData('AnswerT1.x', AnswerT1.x);
    psychoJS.experiment.addData('AnswerT1.y', AnswerT1.y);
    psychoJS.experiment.addData('AnswerT1.leftButton', AnswerT1.leftButton);
    psychoJS.experiment.addData('AnswerT1.midButton', AnswerT1.midButton);
    psychoJS.experiment.addData('AnswerT1.rightButton', AnswerT1.rightButton);
    psychoJS.experiment.addData('AnswerT1.time', AnswerT1.time);
    psychoJS.experiment.addData('AnswerT1.clicked_name', AnswerT1.clicked_name);
    
    // the Routine "answer1" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var restMaxDurationReached;
var restMaxDuration;
var restComponents;
function restRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'rest' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    restClock.reset();
    routineTimer.reset();
    restMaxDurationReached = false;
    // update component parameters for each repeat
    // setup some python lists for storing info about the RestNext
    // current position of the mouse:
    RestNext.x = [];
    RestNext.y = [];
    RestNext.leftButton = [];
    RestNext.midButton = [];
    RestNext.rightButton = [];
    RestNext.time = [];
    RestNext.clicked_name = [];
    gotValidClick = false; // until a click is received
    psychoJS.experiment.addData('rest.started', globalClock.getTime());
    restMaxDuration = null
    // keep track of which components have finished
    restComponents = [];
    restComponents.push(Rest);
    restComponents.push(StartTrialIns2);
    restComponents.push(RestNext);
    restComponents.push(restspace);
    
    restComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function restRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'rest' ---
    // get current time
    t = restClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *Rest* updates
    if (t >= 0.0 && Rest.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Rest.tStart = t;  // (not accounting for frame time here)
      Rest.frameNStart = frameN;  // exact frame index
      
      Rest.setAutoDraw(true);
    }
    
    
    // if Rest is active this frame...
    if (Rest.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *StartTrialIns2* updates
    if (t >= 5 && StartTrialIns2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      StartTrialIns2.tStart = t;  // (not accounting for frame time here)
      StartTrialIns2.frameNStart = frameN;  // exact frame index
      
      StartTrialIns2.setAutoDraw(true);
    }
    
    
    // if StartTrialIns2 is active this frame...
    if (StartTrialIns2.status === PsychoJS.Status.STARTED) {
    }
    
    // *RestNext* updates
    if (t >= 5 && RestNext.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      RestNext.tStart = t;  // (not accounting for frame time here)
      RestNext.frameNStart = frameN;  // exact frame index
      
      RestNext.status = PsychoJS.Status.STARTED;
      RestNext.mouseClock.reset();
      prevButtonState = RestNext.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if RestNext is active this frame...
    if (RestNext.status === PsychoJS.Status.STARTED) {
      _mouseButtons = RestNext.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          RestNext.clickableObjects = eval(restspace)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(RestNext.clickableObjects)) {
              RestNext.clickableObjects = [RestNext.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of RestNext.clickableObjects) {
              if (obj.contains(RestNext)) {
                  gotValidClick = true;
                  RestNext.clicked_name.push(obj.name);
              }
          }
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          RestNext.clickableObjects = eval(restspace)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(RestNext.clickableObjects)) {
              RestNext.clickableObjects = [RestNext.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of RestNext.clickableObjects) {
              if (obj.contains(RestNext)) {
                  gotValidClick = true;
                  RestNext.clicked_name.push(obj.name);
              }
          }
          if (gotValidClick === true) { 
            _mouseXYs = RestNext.getPos();
            RestNext.x.push(_mouseXYs[0]);
            RestNext.y.push(_mouseXYs[1]);
            RestNext.leftButton.push(_mouseButtons[0]);
            RestNext.midButton.push(_mouseButtons[1]);
            RestNext.rightButton.push(_mouseButtons[2]);
            RestNext.time.push(RestNext.mouseClock.getTime());
          }
          if (gotValidClick === true) { // end routine on response
            continueRoutine = false;
          }
        }
      }
    }
    
    // *restspace* updates
    if (t >= 0.0 && restspace.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      restspace.tStart = t;  // (not accounting for frame time here)
      restspace.frameNStart = frameN;  // exact frame index
      
      restspace.setAutoDraw(true);
    }
    
    
    // if restspace is active this frame...
    if (restspace.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    restComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function restRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'rest' ---
    restComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('rest.stopped', globalClock.getTime());
    // store data for psychoJS.experiment (ExperimentHandler)
    psychoJS.experiment.addData('RestNext.x', RestNext.x);
    psychoJS.experiment.addData('RestNext.y', RestNext.y);
    psychoJS.experiment.addData('RestNext.leftButton', RestNext.leftButton);
    psychoJS.experiment.addData('RestNext.midButton', RestNext.midButton);
    psychoJS.experiment.addData('RestNext.rightButton', RestNext.rightButton);
    psychoJS.experiment.addData('RestNext.time', RestNext.time);
    psychoJS.experiment.addData('RestNext.clicked_name', RestNext.clicked_name);
    
    // the Routine "rest" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var fix2MaxDurationReached;
var fix2MaxDuration;
var fix2Components;
function fix2RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'fix2' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    fix2Clock.reset(routineTimer.getTime());
    routineTimer.add(1.250000);
    fix2MaxDurationReached = false;
    // update component parameters for each repeat
    Prime2.setText(prime2);
    psychoJS.experiment.addData('fix2.started', globalClock.getTime());
    fix2MaxDuration = null
    // keep track of which components have finished
    fix2Components = [];
    fix2Components.push(Fix2);
    fix2Components.push(Prime2);
    
    fix2Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function fix2RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'fix2' ---
    // get current time
    t = fix2Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *Fix2* updates
    if (t >= 0.0 && Fix2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Fix2.tStart = t;  // (not accounting for frame time here)
      Fix2.frameNStart = frameN;  // exact frame index
      
      Fix2.setAutoDraw(true);
    }
    
    
    // if Fix2 is active this frame...
    if (Fix2.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 0.5 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (Fix2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      Fix2.tStop = t;  // not accounting for scr refresh
      Fix2.frameNStop = frameN;  // exact frame index
      // update status
      Fix2.status = PsychoJS.Status.FINISHED;
      Fix2.setAutoDraw(false);
    }
    
    
    // *Prime2* updates
    if (t >= 0.5 && Prime2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Prime2.tStart = t;  // (not accounting for frame time here)
      Prime2.frameNStart = frameN;  // exact frame index
      
      Prime2.setAutoDraw(true);
    }
    
    
    // if Prime2 is active this frame...
    if (Prime2.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.5 + 0.75 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (Prime2.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      Prime2.tStop = t;  // not accounting for scr refresh
      Prime2.frameNStop = frameN;  // exact frame index
      // update status
      Prime2.status = PsychoJS.Status.FINISHED;
      Prime2.setAutoDraw(false);
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    fix2Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine && routineTimer.getTime() > 0) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function fix2RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'fix2' ---
    fix2Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('fix2.stopped', globalClock.getTime());
    if (routineForceEnded) {
        routineTimer.reset();} else if (fix2MaxDurationReached) {
        fix2Clock.add(fix2MaxDuration);
    } else {
        fix2Clock.add(1.250000);
    }
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var stimulus2MaxDurationReached;
var stimulus2MaxDuration;
var stimulus2Components;
function stimulus2RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'stimulus2' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    stimulus2Clock.reset();
    routineTimer.reset();
    stimulus2MaxDurationReached = false;
    // update component parameters for each repeat
    Stimulus2.setText(stimulus2);
    // setup some python lists for storing info about the SpaceT2
    // current position of the mouse:
    SpaceT2.x = [];
    SpaceT2.y = [];
    SpaceT2.leftButton = [];
    SpaceT2.midButton = [];
    SpaceT2.rightButton = [];
    SpaceT2.time = [];
    SpaceT2.clicked_name = [];
    gotValidClick = false; // until a click is received
    psychoJS.experiment.addData('stimulus2.started', globalClock.getTime());
    stimulus2MaxDuration = null
    // keep track of which components have finished
    stimulus2Components = [];
    stimulus2Components.push(Stimulus2);
    stimulus2Components.push(Next2);
    stimulus2Components.push(SpaceT2);
    stimulus2Components.push(space);
    
    stimulus2Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function stimulus2RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'stimulus2' ---
    // get current time
    t = stimulus2Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *Stimulus2* updates
    if (t >= 0.0 && Stimulus2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Stimulus2.tStart = t;  // (not accounting for frame time here)
      Stimulus2.frameNStart = frameN;  // exact frame index
      
      Stimulus2.setAutoDraw(true);
    }
    
    
    // if Stimulus2 is active this frame...
    if (Stimulus2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *Next2* updates
    if (t >= 0.0 && Next2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Next2.tStart = t;  // (not accounting for frame time here)
      Next2.frameNStart = frameN;  // exact frame index
      
      Next2.setAutoDraw(true);
    }
    
    
    // if Next2 is active this frame...
    if (Next2.status === PsychoJS.Status.STARTED) {
    }
    
    // *SpaceT2* updates
    if (t >= 0.0 && SpaceT2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      SpaceT2.tStart = t;  // (not accounting for frame time here)
      SpaceT2.frameNStart = frameN;  // exact frame index
      
      SpaceT2.status = PsychoJS.Status.STARTED;
      SpaceT2.mouseClock.reset();
      prevButtonState = SpaceT2.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if SpaceT2 is active this frame...
    if (SpaceT2.status === PsychoJS.Status.STARTED) {
      _mouseButtons = SpaceT2.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          SpaceT2.clickableObjects = eval(space)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(SpaceT2.clickableObjects)) {
              SpaceT2.clickableObjects = [SpaceT2.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of SpaceT2.clickableObjects) {
              if (obj.contains(SpaceT2)) {
                  gotValidClick = true;
                  SpaceT2.clicked_name.push(obj.name);
              }
          }
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          SpaceT2.clickableObjects = eval(space)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(SpaceT2.clickableObjects)) {
              SpaceT2.clickableObjects = [SpaceT2.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of SpaceT2.clickableObjects) {
              if (obj.contains(SpaceT2)) {
                  gotValidClick = true;
                  SpaceT2.clicked_name.push(obj.name);
              }
          }
          if (gotValidClick === true) { 
            _mouseXYs = SpaceT2.getPos();
            SpaceT2.x.push(_mouseXYs[0]);
            SpaceT2.y.push(_mouseXYs[1]);
            SpaceT2.leftButton.push(_mouseButtons[0]);
            SpaceT2.midButton.push(_mouseButtons[1]);
            SpaceT2.rightButton.push(_mouseButtons[2]);
            SpaceT2.time.push(SpaceT2.mouseClock.getTime());
          }
          if (gotValidClick === true) { // end routine on response
            continueRoutine = false;
          }
        }
      }
    }
    
    // *space* updates
    if (t >= 0.0 && space.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      space.tStart = t;  // (not accounting for frame time here)
      space.frameNStart = frameN;  // exact frame index
      
      space.setAutoDraw(true);
    }
    
    
    // if space is active this frame...
    if (space.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    stimulus2Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function stimulus2RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'stimulus2' ---
    stimulus2Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('stimulus2.stopped', globalClock.getTime());
    // store data for psychoJS.experiment (ExperimentHandler)
    psychoJS.experiment.addData('SpaceT2.x', SpaceT2.x);
    psychoJS.experiment.addData('SpaceT2.y', SpaceT2.y);
    psychoJS.experiment.addData('SpaceT2.leftButton', SpaceT2.leftButton);
    psychoJS.experiment.addData('SpaceT2.midButton', SpaceT2.midButton);
    psychoJS.experiment.addData('SpaceT2.rightButton', SpaceT2.rightButton);
    psychoJS.experiment.addData('SpaceT2.time', SpaceT2.time);
    psychoJS.experiment.addData('SpaceT2.clicked_name', SpaceT2.clicked_name);
    
    // the Routine "stimulus2" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var answer2MaxDurationReached;
var answer2MaxDuration;
var answer2Components;
function answer2RoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'answer2' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    answer2Clock.reset();
    routineTimer.reset();
    answer2MaxDurationReached = false;
    // update component parameters for each repeat
    // setup some python lists for storing info about the AnswerT2
    // current position of the mouse:
    AnswerT2.x = [];
    AnswerT2.y = [];
    AnswerT2.leftButton = [];
    AnswerT2.midButton = [];
    AnswerT2.rightButton = [];
    AnswerT2.time = [];
    AnswerT2.clicked_name = [];
    gotValidClick = false; // until a click is received
    psychoJS.experiment.addData('answer2.started', globalClock.getTime());
    answer2MaxDuration = null
    // keep track of which components have finished
    answer2Components = [];
    answer2Components.push(Question2);
    answer2Components.push(right);
    answer2Components.push(left);
    answer2Components.push(AnswerT2);
    
    answer2Components.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function answer2RoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'answer2' ---
    // get current time
    t = answer2Clock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *Question2* updates
    if (t >= 0.0 && Question2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Question2.tStart = t;  // (not accounting for frame time here)
      Question2.frameNStart = frameN;  // exact frame index
      
      Question2.setAutoDraw(true);
    }
    
    
    // if Question2 is active this frame...
    if (Question2.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *right* updates
    if (t >= 0.0 && right.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      right.tStart = t;  // (not accounting for frame time here)
      right.frameNStart = frameN;  // exact frame index
      
      right.setAutoDraw(true);
    }
    
    
    // if right is active this frame...
    if (right.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *left* updates
    if (t >= 0.0 && left.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      left.tStart = t;  // (not accounting for frame time here)
      left.frameNStart = frameN;  // exact frame index
      
      left.setAutoDraw(true);
    }
    
    
    // if left is active this frame...
    if (left.status === PsychoJS.Status.STARTED) {
    }
    
    // *AnswerT2* updates
    if (t >= 0.0 && AnswerT2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      AnswerT2.tStart = t;  // (not accounting for frame time here)
      AnswerT2.frameNStart = frameN;  // exact frame index
      
      AnswerT2.status = PsychoJS.Status.STARTED;
      AnswerT2.mouseClock.reset();
      prevButtonState = AnswerT2.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if AnswerT2 is active this frame...
    if (AnswerT2.status === PsychoJS.Status.STARTED) {
      _mouseButtons = AnswerT2.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          AnswerT2.clickableObjects = eval([right, left])
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(AnswerT2.clickableObjects)) {
              AnswerT2.clickableObjects = [AnswerT2.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of AnswerT2.clickableObjects) {
              if (obj.contains(AnswerT2)) {
                  gotValidClick = true;
                  AnswerT2.clicked_name.push(obj.name);
              }
          }
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          AnswerT2.clickableObjects = eval([right, left])
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(AnswerT2.clickableObjects)) {
              AnswerT2.clickableObjects = [AnswerT2.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of AnswerT2.clickableObjects) {
              if (obj.contains(AnswerT2)) {
                  gotValidClick = true;
                  AnswerT2.clicked_name.push(obj.name);
              }
          }
          if (gotValidClick === true) { 
            _mouseXYs = AnswerT2.getPos();
            AnswerT2.x.push(_mouseXYs[0]);
            AnswerT2.y.push(_mouseXYs[1]);
            AnswerT2.leftButton.push(_mouseButtons[0]);
            AnswerT2.midButton.push(_mouseButtons[1]);
            AnswerT2.rightButton.push(_mouseButtons[2]);
            AnswerT2.time.push(AnswerT2.mouseClock.getTime());
          }
          if (gotValidClick === true) { // end routine on response
            continueRoutine = false;
          }
        }
      }
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    answer2Components.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function answer2RoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'answer2' ---
    answer2Components.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('answer2.stopped', globalClock.getTime());
    // store data for psychoJS.experiment (ExperimentHandler)
    psychoJS.experiment.addData('AnswerT2.x', AnswerT2.x);
    psychoJS.experiment.addData('AnswerT2.y', AnswerT2.y);
    psychoJS.experiment.addData('AnswerT2.leftButton', AnswerT2.leftButton);
    psychoJS.experiment.addData('AnswerT2.midButton', AnswerT2.midButton);
    psychoJS.experiment.addData('AnswerT2.rightButton', AnswerT2.rightButton);
    psychoJS.experiment.addData('AnswerT2.time', AnswerT2.time);
    psychoJS.experiment.addData('AnswerT2.clicked_name', AnswerT2.clicked_name);
    
    // the Routine "answer2" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var EndMaxDurationReached;
var EndMaxDuration;
var EndComponents;
function EndRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'End' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    EndClock.reset();
    routineTimer.reset();
    EndMaxDurationReached = false;
    // update component parameters for each repeat
    // Disable downloading results to browser
    psychoJS._saveResults = 0;
    
    // Generate filename for results
    let filename = psychoJS._experiment._experimentName + '_' + psychoJS._experiment._datetime + '.csv';
    
    // Extract data object from experiment
    let dataObj = psychoJS._experiment._trialsData;
    
    // Convert data object to CSV
    let data = [Object.keys(dataObj[0])].concat(dataObj).map(it => {
        return Object.values(it).toString();
    }).join('\n');
    
    // Send data to OSF via DataPipe
    console.log('Saving data...');
    fetch('https://pipe.jspsych.org/api/data', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            Accept: '*/*',
        },
        body: JSON.stringify({
            experimentID: 'j8SbWj3G2vW7', // UPDATE WITH YOUR DATAPIPE EXPERIMENT ID
            filename: filename,
            data: data,
        }),
    })
    .then(response => response.json())
    .then(result => {
        // Log response and force experiment end
        console.log(result);
        quitPsychoJS();
    })
    .catch(err => {
        // Handle network or server errors
        console.error('Failed to save data:', err);
    });
    psychoJS.experiment.addData('End.started', globalClock.getTime());
    EndMaxDuration = 3
    // keep track of which components have finished
    EndComponents = [];
    EndComponents.push(Exit);
    
    EndComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function EndRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'End' ---
    // get current time
    t = EndClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // is it time to end the Routine? (based on local clock)
    if (t > EndMaxDuration) {
        EndMaxDurationReached = true
        continueRoutine = false
    }
    
    // *Exit* updates
    if (t >= 0.0 && Exit.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      Exit.tStart = t;  // (not accounting for frame time here)
      Exit.frameNStart = frameN;  // exact frame index
      
      Exit.setAutoDraw(true);
    }
    
    
    // if Exit is active this frame...
    if (Exit.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    EndComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function EndRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'End' ---
    EndComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('End.stopped', globalClock.getTime());
    // the Routine "End" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


function importConditions(currentLoop) {
  return async function () {
    psychoJS.importAttributes(currentLoop.getCurrentTrial());
    return Scheduler.Event.NEXT;
    };
}


async function quitPsychoJS(message, isCompleted) {
  // Check for and save orphaned data
  if (psychoJS.experiment.isEntryEmpty()) {
    psychoJS.experiment.nextEntry();
  }
  psychoJS.window.close();
  psychoJS.quit({message: message, isCompleted: isCompleted});
  
  return Scheduler.Event.QUIT;
}
