/* =========================================
   Liel Jungle - script.js
   =========================================
   כל הפונקציונליות של האתר:
   משתנים, פונקציות ואירועים
*/


// =========================================
// משתנים
// =========================================

// מערך של אובייקטים, אובייקט אחד לכל חיה
// לכל חיה יש מקש, שם וקובץ צליל
var animals = [
    { key: "w", name: "Elephant", sound: "sounds/dragon-studio-elephant-trumpeting-494313.mp3" },
    { key: "a", name: "Wolf",     sound: "sounds/mixkit-wolf-howling-1775.wav" },
    { key: "s", name: "Horse",    sound: "sounds/mixkit-scared-horse-neighing-85.wav" },
    { key: "d", name: "Cow",      sound: "sounds/mixkit-cow-moo-in-the-barn-1751.wav" },
    { key: "f", name: "Donkey",   sound: "sounds/mixkit-donkey-scream-1770.wav" },
    { key: "j", name: "Rooster",  sound: "sounds/mixkit-rooster-crowing-in-the-morning-2462.wav" },
    { key: "k", name: "Sheep",    sound: "sounds/mixkit-sheep-sounds-1741.wav" },
    { key: "l", name: "Dog",      sound: "sounds/mixkit-dog-barking-twice-1.wav" }
];

// כמה צלילים הושמעו עד עכשיו
var soundCounter = 0;

// האם מוזיקת הרקע מתנגנת כרגע
var musicIsPlaying = false;

// מוזיקת הרקע
var backgroundMusic = new Audio("sounds/emycutiepants-jungle-ambience-339096.mp3");

// המנגינה חוזרת שוב ושוב
backgroundMusic.loop = true;

// עוצמה נמוכה, כדי שקולות החיות יישמעו טוב
backgroundMusic.volume = 0.4;

// אלמנטים מהעמוד שמשתמשים בהם כמה פעמים
var musicBtn = document.getElementById("musicBtn");
var musicMessage = document.getElementById("musicMessage");


// =========================================
// פונקציות
// =========================================

// מחפשת במערך את החיה שמתאימה למקש שנלחץ
// אם אין חיה כזאת, הפונקציה מחזירה ערך ריק
function findAnimal(key) {
    for (var animal of animals) {
        if (animal.key === key) {
            return animal;
        }
    }
    return undefined;
}

// משמיעה את הצליל של החיה שמתאימה למקש
function playAnimal(key) {
    var animal = findAnimal(key);

    // אם המקש לא שייך לאף חיה, לא עושים כלום
    if (animal === undefined) {
        return;
    }

    var animalSound = new Audio(animal.sound);
    animalSound.play();

    countSound();
    animateCard(key);
}

// סופרת כמה צלילים הושמעו
// ומציגה הודעה מיוחדת כשהמונה מגיע למספרים מסוימים
function countSound() {
    soundCounter = soundCounter + 1;

    switch (soundCounter) {
        case 10:
            alert("Wow! You played 10 jungle sounds!");
            break;
        case 25:
            alert("You are the king of the jungle!");
            break;
    }
}

// גורמת לכפתור של החיה לקפוץ לזמן קצר
function animateCard(key) {
    var card = document.getElementById(key);
    card.classList.add("playing");

    /*
       ************************************************
       דרישה 8
       אלמנט שלא למדנו בכיתה:

       setTimeout

       מה הוא עושה:
       מריץ פונקציה פעם אחת בלבד, אחרי זמן שאנחנו קובעים.
       את הזמן כותבים במילישניות, אלף מילישניות הן שנייה אחת.

       איך השתמשתי בו:
       כשמשמיעים חיה, הכפתור שלה מקבל מחלקה שגורמת לו לגדול ולזהור.
       אחרי 300 מילישניות הפקודה מורידה את המחלקה,
       והכפתור חוזר לגודל הרגיל. כך נוצר אפקט של קפיצה.

       השתמשתי כאן גם בשתי פקודות נוספות שלא למדנו:

       classList.add
       classList.remove

       הראשונה מוסיפה מחלקת עיצוב לאלמנט, והשנייה מורידה אותה.
       ************************************************
    */
    setTimeout(function () {
        card.classList.remove("playing");
    }, 300);
}

// מפעילה את מוזיקת הרקע
function startMusic() {
    backgroundMusic.play()
        // החלק הזה רץ אם המוזיקה התחילה בהצלחה
        .then(function () {
            musicIsPlaying = true;
            musicBtn.innerHTML = "Pause Music";
            musicMessage.style.display = "none";
        })
        // החלק הזה רץ אם הדפדפן חסם את המוזיקה
        // דפדפנים חוסמים צליל עד שהגולש לוחץ על העמוד
        // לכן מציגים הודעה ומנסים שוב בלחיצה הראשונה
        .catch(function () {
            musicIsPlaying = false;
            musicBtn.innerHTML = "Play Music";
            musicMessage.style.display = "block";
            document.addEventListener("click", startMusicOnFirstClick);
            document.addEventListener("keydown", startMusicOnFirstClick);
        });
}

// רצה פעם אחת בלבד, בלחיצה או בהקשה הראשונה
// רק במקרה שהמוזיקה נחסמה
function startMusicOnFirstClick(event) {
    document.removeEventListener("click", startMusicOnFirstClick);
    document.removeEventListener("keydown", startMusicOnFirstClick);

    // אם לחצו על כפתור המוזיקה עצמו, הכפתור כבר מטפל בזה
    if (event.target !== musicBtn) {
        startMusic();
    }
}

// הפעלה ועצירה של מוזיקת הרקע
function toggleMusic() {
    if (musicIsPlaying) {
        backgroundMusic.pause();
        musicIsPlaying = false;
        musicBtn.innerHTML = "Play Music";
    } else {
        startMusic();
    }
}


// =========================================
// אירועים
// =========================================

// אירוע 1
// כשהעמוד נטען, מפעילים את מוזיקת הרקע
window.addEventListener("load", startMusic);

// אירוע 2
// לחיצה על חיה משמיעה את הצליל שלה
// הלולאה עוברת על כל הכפתורים ומוסיפה לכל אחד אירוע לחיצה
// המזהה של כל כפתור הוא האות של המקש שלו
var cards = document.querySelectorAll(".animal");
for (var i = 0; i < cards.length; i++) {
    cards[i].addEventListener("click", function () {
        playAnimal(this.id);
    });
}

// אירוע 3
// הקשה על מקש במקלדת משמיעה את החיה המתאימה
//
// בודקים איזה מקש פיזי נלחץ, ולא איזו אות הוקלדה
// כך האתר עובד גם כשהמקלדת בעברית
//
// למשל, לחיצה על המקש של הפיל נותנת את הקוד הזה:
// KeyW
// מורידים את שלוש האותיות הראשונות, הופכים לאות קטנה
// ומקבלים את האות של המקש
document.addEventListener("keydown", function (event) {
    var code = event.code;

    if (code.slice(0, 3) === "Key") {
        var pressedKey = code.slice(3).toLowerCase();
        playAnimal(pressedKey);
    }
});

// אירוע 4
// לחיצה על כפתור המוזיקה מפעילה או עוצרת אותה
musicBtn.addEventListener("click", toggleMusic);
