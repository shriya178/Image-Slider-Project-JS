const sliderdata = [
  {
    id: 1,
    img: 'https://images.pexels.com/photos/38514791/pexels-photo-38514791.jpeg?_gl=1*dx6zgh*_ga*MTQ4MjEwMjQ3Mi4xNzczODQ2MTM1*_ga_8JE65Q40S6*czE3ODU5MjgzNjQkbzUkZzEkdDE3ODU5MjgzODgkajM2JGwwJGgw',
    title: 'city',
  },
  {
    id: 2,
    img: 'https://images.pexels.com/photos/17835302/pexels-photo-17835302.jpeg?_gl=1*1hiomj6*_ga*MTQ4MjEwMjQ3Mi4xNzczODQ2MTM1*_ga_8JE65Q40S6*czE3ODU5MjgzNjQkbzUkZzEkdDE3ODU5Mjg4NDkkajMkbDAkaDA.jpg',
    title: 'Dog',
  },
  {
    id: 3,
    img: 'https://images.pexels.com/photos/18409147/pexels-photo-18409147.jpeg?_gl=1*1hzlzmp*_ga*MTQ4MjEwMjQ3Mi4xNzczODQ2MTM1*_ga_8JE65Q40S6*czE3ODU5MjgzNjQkbzUkZzEkdDE3ODU5Mjg5MzckajI3JGwwJGgw',
    title: 'Flowers',
  },
  {
    id: 4,
    img: 'https://images.pexels.com/photos/5374420/pexels-photo-5374420.jpeg?_gl=1*c20x18*_ga*MTQ4MjEwMjQ3Mi4xNzczODQ2MTM1*_ga_8JE65Q40S6*czE3ODY0MzM0NzQkbzYkZzEkdDE3ODY0MzQzOTMkajU5JGwwJGgw',
    title: 'Burger',
  },
  {
    id: 5,
    img: 'https://images.pexels.com/photos/15685014/pexels-photo-15685014.jpeg?_gl=1*1ms6507*_ga*MTQ4MjEwMjQ3Mi4xNzczODQ2MTM1*_ga_8JE65Q40S6*czE3ODU5MjgzNjQkbzUkZzEkdDE3ODU5MjkyMDkkajUxJGwwJGgw',
    title: 'city',
  },
  {
    id: 6,
    img: 'https://images.pexels.com/photos/38705590/pexels-photo-38705590.jpeg?_gl=1*13dp1o3*_ga*MTQ4MjEwMjQ3Mi4xNzczODQ2MTM1*_ga_8JE65Q40S6*czE3ODY0MzM0NzQkbzYkZzEkdDE3ODY0MzM3NzckajE5JGwwJGgw',
    title: 'avian',
  },
];

let index = 0;

const img = document.getElementById('SliderImage');

function showslider() {
  img.src = sliderdata[index].img;
  img.title = sliderdata[index].title;
}

showslider();

function prev() {
  index--;
  if (index < 0) {
    index = sliderdata.length - 1;
  }
  showslider();
}

function next() {
  index++;
  if (index > sliderdata.length - 1) {
    index = 0;
  }
  showslider();
}

setInterval(() => {
  next();
}, 5000);
