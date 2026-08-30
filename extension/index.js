"use strict";

var COLORS = {
  primary: "white",
  secondary: "gray",
  accent: "teal"
};

function compactView() {
  return View.hstack(
    [
      View.icon("circle.fill", {
        size: 9,
        color: COLORS.accent
      }),
      View.text("Oura", {
        style: "caption",
        color: COLORS.primary
      })
    ],
    {
      spacing: 6,
      align: "center"
    }
  );
}

function minimalLeadingView() {
  return View.icon("circle.fill", {
    size: 10,
    color: COLORS.accent
  });
}

function minimalTrailingView() {
  return View.text("Oura", {
    style: "monospacedSmall",
    color: COLORS.primary
  });
}

function expandedView() {
  return View.hstack(
    [
      View.icon("circle.fill", {
        size: 20,
        color: COLORS.accent
      }),

      View.vstack(
        [
          View.text("Oura", {
            style: "title",
            color: COLORS.primary
          }),

          View.text("Integration ready", {
            style: "footnote",
            color: COLORS.secondary
          })
        ],
        {
          spacing: 3,
          align: "leading"
        }
      )
    ],
    {
      spacing: 10,
      align: "center"
    }
  );
}

function fullExpandedView() {
  return View.vstack(
    [
      View.hstack(
        [
          View.icon("circle.fill", {
            size: 16,
            color: COLORS.accent
          }),

          View.text("Oura", {
            style: "title",
            color: COLORS.primary
          })
        ],
        {
          spacing: 8,
          align: "center"
        }
      ),

      View.spacer(),

      View.vstack(
        [
          View.text("SuperIsland Oura", {
            style: "body",
            color: COLORS.primary
          }),

          View.text("Waiting for authentication", {
            style: "footnote",
            color: COLORS.secondary
          })
        ],
        {
          spacing: 4,
          align: "center"
        }
      ),

      View.spacer()
    ],
    {
      spacing: 8,
      align: "leading"
    }
  );
}

SuperIsland.registerModule({
  compact: compactView,

  minimalCompact: {
    leading: minimalLeadingView,
    trailing: minimalTrailingView,
    precedence: 0
  },

  expanded: expandedView,

  fullExpanded: fullExpandedView
});