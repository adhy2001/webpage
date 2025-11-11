document.addEventListener("DOMContentLoaded", () => {
  const toggleBoard = document.getElementById("toggleBoard");
  const toggleNotice = document.getElementById("toggleNotice");
  const journeyBoard = document.getElementById("journeyBoard");
  const noticeBoard = document.getElementById("noticeBoard");
  const overlay = document.getElementById("overlay");

  function closeAll() {
    journeyBoard.classList.remove("active");
    noticeBoard.classList.remove("active");
    overlay.classList.remove("active");
  }

  toggleBoard.addEventListener("click", () => {
    const active = journeyBoard.classList.toggle("active");
    noticeBoard.classList.remove("active");
    overlay.classList.toggle("active", active);
  });

  toggleNotice.addEventListener("click", () => {
    const active = noticeBoard.classList.toggle("active");
    journeyBoard.classList.remove("active");
    overlay.classList.toggle("active", active);
  });

  overlay.addEventListener("click", closeAll);

  // JSON Data
  const project = {
    title: "Technical Project Management",
    tasks: [
      {
        task_title: "Explore the world of management",
        assets: [
          {
            asset_title: "Technical Project Management",
            asset_description: "Watch this introductory video to learn the principles of project management.",
            asset_content: "https://www.youtube.com/embed/TiMRwri1xJ8",
            asset_content_type: "video"
          },
          {
            asset_title: "Threadbuild",
            asset_description: "Watch and build threads based on the content below.",
            asset_content_type: "threadbuild"
          },
          {
            asset_title: "Structure your Pointers",
            asset_description: "Write a 400-500 word article summarizing your understanding.",
            asset_content_type: "article"
          },
          {
            asset_title: "4SA Method",
            asset_description: "Explore more about the 4SA Method.",
            asset_content_type: "method"
          }
        ]
      }
    ]
  };

  const content = document.getElementById("content");

  // Render Assets
  project.tasks[0].assets.forEach(asset => {
    const card = document.createElement("div");
    card.classList.add("card");

    const title = document.createElement("h2");
    title.textContent = asset.asset_title;
    card.appendChild(title);

    const desc = document.createElement("p");
    desc.textContent = asset.asset_description;
    card.appendChild(desc);

    if (asset.asset_content_type === "video") {
      const iframe = document.createElement("iframe");
      iframe.src = asset.asset_content;
      iframe.frameBorder = "0";
      iframe.allowFullscreen = true;
      card.appendChild(iframe);
    }

    if (asset.asset_content_type === "threadbuild") {
      const box = document.createElement("div");
      box.classList.add("thread-box");

      box.innerHTML = `
        <h3>Thread A</h3>
        <label>Sub Thread 1</label>
        <textarea placeholder="Enter Sub Thread details here..."></textarea>
        <label>Sub Interpretation 1</label>
        <textarea placeholder="Enter your interpretation here..."></textarea>
        <button class="add-btn">+ Add Sub Thread</button>
        <button class="add-btn">+ Add Interpretation</button>
      `;
      card.appendChild(box);
    }

    if (asset.asset_content_type === "article") {
      const box = document.createElement("div");
      box.classList.add("thread-box");
      box.innerHTML = `
        <h3>Title</h3>
        <textarea placeholder="Enter the article title here..."></textarea>
        <h3>Content</h3>
        <textarea placeholder="Write your 400-500 word article here..."></textarea>
      `;
      card.appendChild(box);
    }

    if (asset.asset_content_type === "method") {
      const box = document.createElement("div");
      box.classList.add("thread-box");
      box.innerHTML = `
        <h3>Introduction</h3>
        <textarea placeholder="Write your introduction here..."></textarea>
        <h3>Thread A</h3>
        <textarea placeholder="Enter your thread details..."></textarea>
        <h3>Description</h3>
        <textarea placeholder="Write your 4SA description here..."></textarea>
      `;
      card.appendChild(box);
    }

    content.appendChild(card);
  });
});