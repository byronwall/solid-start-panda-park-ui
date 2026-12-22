// Only a read inside a <Suspense> child can fall back there. A <Suspense> in
// the `fallback` attribute does not count.
const insideSuspense = (node) => {
  for (let child = node; child.parent; child = child.parent) {
    const parent = child.parent;
    if (
      parent.type === "JSXElement" &&
      child !== parent.openingElement &&
      parent.openingElement.name.name === "Suspense"
    ) {
      return true;
    }
  }
  return false;
};

const resourceName = ({ id, init }) => {
  const callee = init?.type === "CallExpression" ? init.callee.name : "";
  if (!/^(createAsync|createResource)$/.test(callee ?? "")) return null;
  const binding = id.type === "ArrayPattern" ? id.elements[0] : id;
  return binding?.type === "Identifier" ? binding.name : null;
};

// Reports `data()` on a resource that the same file declares. A resource that
// a hook returns is out of reach, so review those by hand.
export default {
  meta: {
    type: "problem",
    docs: { description: "Read a resource with .latest outside <Suspense>." },
    messages: {
      latest:
        "Read {{name}}.latest here, or move this read inside a <Suspense> child in this file. A plain read outside one falls back at the page's boundary on every refetch and unmounts the page.",
    },
    schema: [],
  },
  create(context) {
    const names = new Set();
    const calls = [];
    return {
      VariableDeclarator(node) {
        const name = resourceName(node);
        if (name) names.add(name);
      },
      CallExpression(node) {
        if (
          node.callee.type === "Identifier" &&
          node.arguments.length === 0 &&
          !insideSuspense(node)
        ) {
          calls.push(node);
        }
      },
      "Program:exit"() {
        for (const node of calls) {
          const { name } = node.callee;
          if (names.has(name)) {
            context.report({ node, messageId: "latest", data: { name } });
          }
        }
      },
    };
  },
};
