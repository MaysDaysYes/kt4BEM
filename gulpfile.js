function buildCSS() {
  const decl = require("./page.decl");

  const level = process.argv.includes("--level mobile") ? "mobile" : "common";

  const files = [];

  decl.blocks.forEach((block) => {
    files.push(`common.blocks/${block.name}/**/*.css`);

    if (level === "mobile") {
      files.push(`mobile.blocks/${block.name}/**/*.css`);
    }
  });

  return gulp
    .src(files, { allowEmpty: true })
    .pipe(concat("bundle.css"))
    .pipe(cleanCSS())
    .pipe(gulp.dest("dist"));
}
