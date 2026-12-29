<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Shop Window Stories</title>
    <style>
        body { font-family: sans-serif; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; margin: 0; background: #f0f0f0; }
        #poster { background: white; padding: 140px; border: 1px solid #ccc; box-shadow: 0 0 10px rgba(0,0,0,0.1); text-align: center; }
    </style>
</head>
<body>
    <div id="poster">
        <h1>Shop Window</h1>
        <p id="story">A shop window is a threshold to a dream.</p>
        <button onclick="changeStory()">Show Next</button>
    </div>
    <script>
        const stories = ["The shop window is a screen.","The baker left a note in the window.", "A stray cat watches the reflection.", "The mannequin seems to have moved."];
        function changeStory() {
            document.getElementById('story').innerText = stories[Math.floor(Math.random() * stories.length)];
        }
    </script>
</body>
</html>
