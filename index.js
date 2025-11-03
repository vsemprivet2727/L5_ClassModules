define(['./PopularLibrary'], function(PopularLibrary) {
    const libraries = [
        new PopularLibrary(300, 'Сэмпл Текст', true, 100),
        new PopularLibrary(200, 'Sample Text', false, 120)
    ];

    libraries.forEach(library => {
        console.log(library.show());
    });
});