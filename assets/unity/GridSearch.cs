using System;
using System.Collections.Generic;

namespace GameDevMaster {
    // Works without a Unity scene. Caller owns the immutable grid during the search.
    public static class GridSearch {
        public sealed class Route {
            public long Cost;
            public int[] Path;
            public int Expanded;
        }

        struct Entry : IComparable<Entry> {
            public int Id;
            public long Score;
            public long Cost;
            public int CompareTo(Entry other) {
                int order = Score.CompareTo(other.Score);
                return order == 0 ? Id.CompareTo(other.Id) : order;
            }
        }

        public static Route Find(int[] cells, int width, int start, int goal, bool dijkstra = false) {
            if (cells == null || cells.Length == 0 || cells.Length > 1000000 ||
                width <= 0 || cells.Length % width != 0 ||
                start < 0 || start >= cells.Length || goal < 0 || goal >= cells.Length)
                throw new ArgumentException("Invalid grid or endpoints");
            int min = int.MaxValue;
            foreach (int w in cells) {
                if (w < 0 || w > 1000000) throw new ArgumentException("Invalid cost");
                if (w > 0) min = Math.Min(w, min);
            }
            if (cells[start] == 0 || cells[goal] == 0) return null;
            long H(int i) => dijkstra ? 0L : (long)min *
                (Math.Abs(i % width - goal % width) + Math.Abs(i / width - goal / width));
            var best = new long[cells.Length];
            var prev = new int[cells.Length];
            for (int i = 0; i < cells.Length; i++) best[i] = long.MaxValue;
            var open = new SortedSet<Entry>();
            best[start] = 0;
            prev[start] = -1;
            open.Add(new Entry { Id=start, Score=H(start), Cost=0 });
            int expanded = 0;
            while (open.Count > 0) {
                Entry current = open.Min;
                open.Remove(current);
                int id = current.Id;
                if (current.Cost != best[id]) continue;
                expanded++;
                if (id == goal) {
                    var path = new List<int>();
                    for (int i = goal; i != -1; i = prev[i]) path.Add(i);
                    path.Reverse();
                    return new Route { Cost=current.Cost, Path=path.ToArray(), Expanded=expanded };
                }
                void Visit(int n) {
                    if (n < 0 || n >= cells.Length || cells[n] == 0) return;
                    long g = current.Cost + cells[n];
                    if (g >= best[n]) return;
                    best[n] = g;
                    prev[n] = id;
                    open.Add(new Entry { Id=n, Score=g + H(n), Cost=g });
                }
                Visit(id - width);
                if (id % width > 0) Visit(id - 1);
                if (id % width + 1 < width) Visit(id + 1);
                Visit(id + width);
            }
            return null;
        }
    }
}
