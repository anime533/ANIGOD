const episodes = [
  {
    videoId: "jrCFNTB-878?si=nosvUVpUWVinEuR_",
    synopsis: "Yuji Itadori is an ordinary high schooler until he swallows a cursed object to save his friends, becoming the host of the powerful curse Sukuna. Suddenly thrust into the world of jujutsu sorcery, Yuji enrolls at Tokyo Jujutsu High. Under the mentorship of the enigmatic Satoru Gojo, he begins training to control his new powers. The episode sets the stage for his journey to fight curses. It introduces key themes of friendship and sacrifice.",
    cast: ["Yuji Itadori", "Satoru Gojo"]
  },
  {
    videoId: "18uiyfEZPPg?si=yF7WtXimiVGTAkFk",
    synopsis: "Yuji trains alongside Megumi Fushiguro and Nobara Kugisaki, two skilled jujutsu students. They learn to harness cursed energy and develop combat skills essential for battling evil spirits. Gojo pushes them to their limits with harsh but effective lessons. The episode reveals more about their personalities and motivations. It sets up the trio's dynamic as they prepare for dangerous missions.",
    cast: ["Yuji Itadori", "Megumi Fushiguro", "Nobara Kugisaki", "Satoru Gojo"]
  },
  {
    videoId: "cjNdKkJrthQ?si=De5haViC3SFcSehs",
    synopsis: "During their first mission, Yuji, Megumi, and Nobara face a powerful curse threatening civilians. Each student's abilities are tested as they work together to protect the innocent. Megumi’s tactical mindset, Nobara’s fierce determination, and Yuji’s raw strength come to the forefront. Meanwhile, the malevolent curse Mahito observes, plotting his next move. The episode highlights the dangers of their world and the stakes involved.",
    cast: ["Yuji Itadori", "Megumi Fushiguro", "Nobara Kugisaki", "Mahito"]
  },
  {
    videoId: "99otH403ENw?si=29JuQZqC4tNLieDA",
    synopsis: "Yuji grapples with the curse Sukuna inside him, struggling to control its dark influence. The students embark on missions to protect civilians from rising curse attacks. Nobara's courage and confidence shine as she confronts threats head-on. Gojo reveals more about the complexities of jujutsu sorcery and the burden they bear. The episode deepens character relationships and builds tension.",
    cast: ["Yuji Itadori", "Nobara Kugisaki", "Satoru Gojo"]
  },
  {
    videoId: "fMDadhZapbI?si=5KhyVhrE33hMkJ1D",
    synopsis: "The sinister curse Mahito directly targets Yuji, forcing a brutal battle that challenges the limits of his abilities. With teamwork and sacrifice, Yuji, Megumi, and Nobara confront the dangers lurking in their world. The fight showcases the risks of their powers and the emotional toll on the students. It also exposes Mahito’s cruel and manipulative nature. The episode ends with a sobering reminder of the price of sorcery.",
    cast: ["Yuji Itadori", "Megumi Fushiguro", "Nobara Kugisaki", "Mahito"]
  }
];

function changeEpisode(index, btn) {
  const iframe = document.getElementById("videoPlayer");
  const synopsisBox = document.getElementById("synopsisBox");
  const episode = episodes[index];

  // Update video
  iframe.src = `https://www.youtube.com/embed/${episode.videoId}`;

  // Update synopsis
  synopsisBox.innerHTML = `
    <h3>Episode ${index + 1} Synopsis</h3>
    <p>${episode.synopsis}</p>
    <h4>Cast:</h4>
    <ul>
      ${episode.cast.map(name => `<li>${name}</li>`).join("")}
    </ul>
  `;

  // Button highlighting
  document.querySelectorAll(".episode-buttons button").forEach(button => {
    button.classList.remove("active");
  });
  btn.classList.add("active");
}
