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
document.querySelector(".sub-div").innerHTML = `
    <div class = "card">
        <img 
            src="${images[1].src}"
            alt="blah"
        />
        <h3>${images[1].title}</h3>
    </div>
`;
