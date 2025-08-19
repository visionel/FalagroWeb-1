export default function ImageGallery() {
  const images = [
    {
      src: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      alt: "Professional road bike"
    },
    {
      src: "https://pixabay.com/get/g9625be92b614491ab815e61d86a18455823eef49ded68763e138cde688f3bd2b15f84bbcb5509b5abc04bf81fcb506005d4329ce5822bc34f9ad55e4bae7f2ca_1280.jpg",
      alt: "Mountain bike on trail"
    },
    {
      src: "https://images.unsplash.com/photo-1571068316344-75bc76f77890?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      alt: "Electric bike in city"
    },
    {
      src: "https://images.unsplash.com/photo-1502744688674-c619d1586c9e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      alt: "Children's bike with safety gear"
    },
    {
      src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=600&h=400",
      alt: "Professional bike repair service"
    },
    {
      src: "https://pixabay.com/get/g0b1d12a53b4a9409400828433d3e72c168e955c6dd97533a92f9907a7dceec441ca90503deb941ff17e7cd2ef8052625576616576cee6cc4a9c70e99ad968345_1280.jpg",
      alt: "Bike accessories and gear"
    }
  ];

  return (
    <section className="py-20 bg-falagro-gray-light">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-poppins font-bold text-falagro-gray mb-4" data-testid="gallery-title">
            Unsere Fahrräder
          </h2>
          <p className="text-lg text-gray-600" data-testid="gallery-subtitle">
            Entdecken Sie unsere vielfältige Auswahl
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {images.map((image, index) => (
            <img 
              key={index}
              src={image.src}
              alt={image.alt}
              className="rounded-xl shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
              data-testid={`gallery-image-${index}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
