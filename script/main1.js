function getLike_dislike_share_subscriber() {
  // Fetching like and dislike counts
  fetch(
    "https://www.googleapis.com/youtube/v3/videos?part=statistics&id=PdjB4xRIx_w&key=AIzaSyDY5nUnHKu96OszQsq4y9pkwTBKEpDsa9g"
  )
    .then((response) => response.json())
    .then((data) => {
      const likeCount = data.items[0].statistics.likeCount;
      console.log(`Likes: ${likeCount}`);

      // Fetching share count
      const shareCount = data.items[0].statistics.shareCount;
      if (shareCount !== undefined) {
        console.log(`Shares: ${shareCount}`);
      } else {
        console.log("Share count is not available.");
      }
    })
    .catch((error) =>
      console.error("Error fetching like/dislike data:", error)
    );

  // Fetching subscriber count
  fetch(
    "https://www.googleapis.com/youtube/v3/channels?part=statistics&id=UCQ3UGqX4-Blldu3P7eBHyvA&key=AIzaSyDY5nUnHKu96OszQsq4y9pkwTBKEpDsa9g"
  )
    .then((response) => response.json())
    .then((data) => {
      const subscriberCount = data.items[0].statistics.subscriberCount;
      console.log(`Subscribers: ${subscriberCount}`);
    })
    .catch((error) => console.error("Error fetching subscriber data:", error));
}

// Call the function
getLike_dislike_share_subscriber();
