<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Shop Window Stories - Interactive Showcase</title>
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; display: flex; flex-direction: column; align-items: center; justify-content: center; height: 100vh; margin: 0; background: #eef2f5; }
        #poster { background: white; padding: 180px; border-radius: 12px; border: 1px solid #d1d5db; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); text-align: center; max-width: 600px; }
    </style>
</head>
<body>
    <div id="poster">
        <h1>Shop Window</h1>
        <p id="story">A shop window is a threshold to a dream.</p>
        <button onclick="changeStory()">Show Next</button>
    </div>
    <script>
        const stories = [
            "The shop window is a luminous screen framing quiet urban dreams.",
            "The baker left a warm pastry and a handwritten note in the window.",
            "A stray calico cat watches its own reflection in the twilight glass.",
            "The antique mannequin subtly shifts position every time the hour strikes.",
            "Vintage postcards from 1952 are arranged in a delicate fan pattern."
        ];
        function changeStory() {
            const el = document.getElementById('story');
            el.style.opacity = 0;
            setTimeout(() => {
                el.innerText = stories[Math.floor(Math.random() * stories.length)];
                el.style.opacity = 1;
            }, 200);
        }
    </script>
</body>
</html>
