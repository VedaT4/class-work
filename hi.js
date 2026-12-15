document.querySelector("h3").textContent = "helloooooo";
const images = [
  {
    src: "https://images.pexels.com/photos/40416791/pexels-photo-40416791.jpeg",
    title: "Forest",
    tag: "Nature",
  },
  {
    src: "https://images.pexels.com/photos/38247075/pexels-photo-38247075.jpeg",
    title: "Flower",
    tag: "Book",
  },
  {
    src: "https://images.pexels.com/photos/32028755/pexels-photo-32028755.jpeg",
    title: "Leaves",
    tag: "Cat",
  },
];
document.querySelector("section").innerHTML = `
    <article class="card">
      <img
          src="${images[0].src}"
          alt="blah"
      />
      <h3 class="h3">${images[0].title}</h3>
    </article>
        
    <article class="card">
      <img
          src="${images[1].src}"
          alt="blah"
      />
      <h3 class="h3">${images[1].title}</h3>
    </article>

    <article class="card">
      <img
          src="${images[2].src}"
          alt="blah"
      />
      <h3 class="h3">${images[2].title}</h3>
    </article>

    <article class="card">
      <img
          src="${images[2].src}"
          alt="blah"
      />
      <h3 class="h3">${images[2].title}</h3>
    </article>
  
    <article class="card">
      <img
          src="${images[1].src}"
          alt="blah"
      />
      <h3 class="h3">${images[1].title}</h3>
    </article>

      <article class="card">
      <img
          src="${images[1].src}"
          alt="blah"
      />
      <h3 class="h3">${images[1].title}</h3>
    </article>

    <article class="card">
      <img
          src="${images[2].src}"
          alt="blah"
      />
      <h3 class="h3">${images[2].title}</h3>
    </article>

    <article class="card">
      <img
          src="${images[2].src}"
          alt="blah"
      />
      <h3 class="h3">${images[2].title}</h3>
    </article>
  
    <article class="card">
      <img
          src="${images[1].src}"
          alt="blah"
      />
      <h3 class="h3">${images[1].title}</h3>
    </article>
`;

images.forEach((img) => console.log(img.title));

// const firstArt = document.querySelector("article");

// firstArt.addEventListener("click", (event) => {
//   console.log(event.target);
// });

const collectionofImages = document.querySelectorAll("article");
collectionofImages.forEach((element) => {
  element.addEventListener("click", (e) => {
    console.log(e.target)
  })
});