(function () {
  var data = window.TIZIFAN_SEARCH_DATA || [];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderCards(container, list) {
    if (!container) return;
    if (list.length === 0) {
      container.innerHTML =
        '<div class="info-box" style="grid-column: 1 / -1;"><p style="margin:0;">未找到完全匹配的内容，建议缩短关键词或前往 <a href="knowledge/index.html">知识库</a> / <a href="tags.html">标签索引</a> 浏览。</p></div>';
      return;
    }

    container.innerHTML = list
      .map(function (item) {
        var tagsHtml = (item.tags || [])
          .slice(0, 2)
          .map(function (t) {
            return "#" + escapeHtml(t);
          })
          .join(" ");
        return (
          '<article class="article-card is-compact">' +
          '<div class="article-card-body">' +
          '<div class="article-card-meta">' +
          '<span class="badge badge-section">' + escapeHtml(item.section) + "</span>" +
          '<span class="badge badge-cat">' + escapeHtml(item.category) + "</span>" +
          "<span>更新于 " + escapeHtml(item.updated) + "</span>" +
          "</div>" +
          '<h3 class="article-card-title"><a href="' + escapeHtml(item.href) + '">' + escapeHtml(item.title) + "</a></h3>" +
          '<p class="article-card-summary">' + escapeHtml(item.summary) + "</p>" +
          '<div class="article-card-footer">' +
          '<span class="reading-time">' + tagsHtml + "</span>" +
          '<a class="read-more" href="' + escapeHtml(item.href) + '">查看详情 →</a>' +
          "</div>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  // Search page mode
  var form = document.getElementById("search-form");
  var input = document.getElementById("search-input");
  var stats = document.getElementById("search-stats");
  var results = document.getElementById("search-results");

  if (form && input && stats && results) {
    function runSearch(query) {
      var q = (query || "").trim().toLowerCase();
      var terms = q.split(/\s+/).filter(Boolean);
      var matched =
        terms.length === 0
          ? data.slice(0, 9)
          : data.filter(function (item) {
              var hay = [item.title, item.summary, item.section, item.category]
                .concat(item.tags || [])
                .join(" ")
                .toLowerCase();
              return terms.every(function (t) {
                return hay.indexOf(t) !== -1;
              });
            });

      if (terms.length === 0) {
        stats.textContent = "当前共收录 " + data.length + " 条可检索内容，以下展示近期条目：";
      } else {
        stats.textContent = "关键词「" + query.trim() + "」共匹配到 " + matched.length + " 条结果：";
      }
      renderCards(results, matched);
    }

    var params = new URLSearchParams(window.location.search);
    var initialQ = params.get("q") || "";
    input.value = initialQ;
    runSearch(initialQ);

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      runSearch(input.value);
    });
    input.addEventListener("input", function () {
      runSearch(input.value);
    });
  }

  // Tags page mode
  var tagCloud = document.getElementById("tag-cloud");
  var tagStats = document.getElementById("tag-stats");
  var tagResults = document.getElementById("tag-results");

  if (tagCloud && tagStats && tagResults) {
    var counts = {};
    data.forEach(function (item) {
      (item.tags || []).forEach(function (t) {
        counts[t] = (counts[t] || 0) + 1;
      });
    });

    var sortedTags = Object.keys(counts).sort(function (a, b) {
      return counts[b] - counts[a] || a.localeCompare(b, "zh-CN");
    });

    function selectTag(tag) {
      var list = tag
        ? data.filter(function (item) {
            return (item.tags || []).indexOf(tag) !== -1;
          })
        : data;

      tagStats.textContent = tag
        ? "标签「#" + tag + "」共匹配到 " + list.length + " 篇相关内容："
        : "全部内容（共 " + list.length + " 篇），点击上方任意标签可快速筛选：";

      var buttons = tagCloud.querySelectorAll("button[data-tag]");
      buttons.forEach(function (btn) {
        var active = btn.getAttribute("data-tag") === (tag || "");
        btn.style.background = active ? "var(--primary)" : "";
        btn.style.color = active ? "#ffffff" : "";
        btn.style.borderColor = active ? "var(--primary)" : "";
      });

      renderCards(tagResults, list);
    }

    var html =
      '<button type="button" class="tag-chip" data-tag="" style="cursor:pointer;">全部（' +
      data.length +
      "）</button>" +
      sortedTags
        .map(function (t) {
          return (
            '<button type="button" class="tag-chip" data-tag="' +
            escapeHtml(t) +
            '" style="cursor:pointer;">#' +
            escapeHtml(t) +
            "（" +
            counts[t] +
            "）</button>"
          );
        })
        .join("");

    tagCloud.innerHTML = html;
    tagCloud.addEventListener("click", function (e) {
      var btn = e.target.closest("button[data-tag]");
      if (!btn) return;
      selectTag(btn.getAttribute("data-tag"));
    });

    var tagParam = new URLSearchParams(window.location.search).get("tag") || "";
    selectTag(tagParam);
  }
})();
