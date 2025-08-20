import React from "react";

const Page = async () => {
  const res = await fetch("https://api.chucknorris.io/jokes/random", {
next: {revalidate: 10000}  });
  const joke = await res.json();
  return (
    <>
      <h1>Random Joke</h1>
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam illo id
        maiores rerum? Rem distinctio aspernatur, eligendi magni facilis
        deserunt provident mollitia tenetur est iste quia eaque, atque neque?
        Vitae obcaecati, in voluptates assumenda cumque non molestias natus,
        veritatis earum enim nemo, quod debitis. Esse nam voluptates non
        voluptatem blanditiis reprehenderit quis ratione deserunt dolores fuga.
        Quae ut illo impedit accusamus ipsa doloribus cumque odit magni quidem
        alias neque nobis excepturi, ipsam quisquam possimus, quam voluptatibus!
        Laudantium qui, sint, nemo obcaecati pariatur quis perspiciatis
        inventore architecto eligendi veritatis provident dolores deleniti quod
        accusantium soluta aperiam. Sit, sapiente deserunt. Obcaecati,
        repellendus.
      </p>
      <p>{joke.value}</p>
    </>
  );
};

export default Page;
