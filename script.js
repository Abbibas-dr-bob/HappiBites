const buttons = document.querySelectorAll(".sidebar button");
const sections = document.querySelectorAll(".section");

buttons.forEach(button => {
    button.onclick = () => {
        buttons.forEach(btn => btn.classList.remove("active"));
        sections.forEach(sec => sec.classList.remove("active"));

        button.classList.add("active");
        document.getElementById(button.dataset.section).classList.add("active");
    };
});

/* ABOUT US SLIDER */
const people = [
    {
        name: "Justin C. Robosa",
        birthday: "Birthday: September 20 2006",
        desc: "Co-baker, soon to be web developer, and social media assistant manager of Happi Bites, bringing both delicious treats and a digital presence to our beloved bakery.",
        img: "me.jfif"
    },
    {
        name: "Jocelyn C. Robosa (Mom)",
        birthday: "Birthday: March 16 1975",
        desc: "Founder, heart, and main baker of Happi Bites, whose passion for baking started it all and continues to shape every treat we share.",
        img: "mom.jfif"
    },
    {
        name: "Jazmine C. Robosa (Sister)",
        birthday: "Birthday: February 2 2003",
        desc: "Co-baker, manager, and head barista of Happi Bites, handling day-to-day operations while ensuring every cup and bite gives you joy.",
        img: "sister.jfif"
    }
];

let current = 0;

const img = document.getElementById("about-img");
const name = document.getElementById("about-name");
const bday = document.getElementById("about-bday");
const desc = document.getElementById("about-desc");

document.querySelector(".left").onclick = () => {
    current = (current - 1 + people.length) % people.length;
    updateProfile();
};

document.querySelector(".right").onclick = () => {
    current = (current + 1) % people.length;
    updateProfile();
};

function updateProfile() {
    img.src = people[current].img;
    name.textContent = people[current].name;
    bday.textContent = "🎂 " + people[current].birthday;
    desc.textContent = people[current].desc;
}
