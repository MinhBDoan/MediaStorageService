async function testMicroservice() {

    // STORE media
    await fetch('http://localhost:3000/media', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            mediaId: '123',
            mediaPath: '/uploads/RandomPicture.png',
            mediaType: 'image'
        })
    });

    console.log('Media stored');

    // RETRIEVE media
    const response = await fetch('http://localhost:3000/media/123');
    const data = await response.json();

    console.log('Retrieved media:');
    console.log(data);

    // DELETE media
    await fetch('http://localhost:3000/media/123', {
        method: 'DELETE'
    });

    console.log('Media deleted');
}

// Run the test

testMicroservice();