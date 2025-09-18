const tracks = [
    {
      title: "Time",
      description:
        "Um dos maiores clássicos, a música aborda o tempo que passa e a urgência da vida. Conhecida pelo seu riff marcante e solos de guitarra de David Gilmour.",
      rank: 1,
    },
    {
      title: "Money",
      description:
        "Faixa com assinatura inconfundível de caixa registradora, critica o consumismo e a ganância.",
      rank: 2,
    },
    {
      title: "Us and Them",
      description:
        "Uma balada melancólica que fala sobre conflitos humanos e diferenças sociais.",
      rank: 3,
    },
    {
      title: "The Great Gig in the Sky",
      description:
        "Reconhecida pelo vocal emotivo de Clare Torry, essa faixa é uma reflexão sobre a morte.",
      rank: 4,
    },
    {
      title: "Brain Damage",
      description:
        "Música que aborda temas como a loucura e alienação, inspirada na saúde mental de Syd Barrett.",
      rank: 5,
    },
    {
      title: "Eclipse",
      description:
        "Faixa final que sintetiza os temas do álbum, com uma poderosa conclusão musical e lírica.",
      rank: 6,
    },
    {
      title: "Breathe",
      description:
        "Introduz o álbum com um clima calmo e meditativo, convidando a reflexão.",
      rank: 7,
    },
    {
      title: "On the Run",
      description:
        "Faixa instrumental eletrônica que cria tensão e sensação de pressa.",
      rank: 8,
    },
  ];
  
  function populateTracks() {
    const list = document.getElementById("trackList");
    // Ordena pelo rank (já está ordenado, mas só para garantir)
    tracks.sort((a, b) => a.rank - b.rank);
    for (const track of tracks) {
      const li = document.createElement("li");
      li.classList.add("track-item");
      li.innerHTML = `
        <span class="rank">${track.rank}</span>
        <strong>${track.title}</strong>
        <p>${track.description}</p>
      `;
      list.appendChild(li);
    }
  }
  
  populateTracks();
  