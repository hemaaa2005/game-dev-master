#if UNITY_EDITOR
using System;
using System.Linq;
using System.IO;
using UnityEditor;
using UnityEngine;

public static class GdmImportCheck {
    [Serializable] public class Level { public int level,triangles,materials; }
    [Serializable] public class Report { public string status; public Level[] levels; }

    [MenuItem("Tools/Game Dev Master/Check selected LOD report")]
    public static void Check() {
        var report = Selection.activeObject as TextAsset;
        if (!report) throw new InvalidOperationException("Select report.json");
        var data = JsonUtility.FromJson<Report>(report.text);
        if (data == null || data.status!="passed" || data.levels?.Length!=3)
            throw new InvalidDataException("Incomplete report");
        var dir=Path.GetDirectoryName(AssetDatabase.GetAssetPath(report)).Replace('\\','/');
        for(int i=0;i<3;i++){
            Level row=data.levels[i];
            string file=dir+"/Prop_LOD"+i+".fbx";
            var model=AssetDatabase.LoadAssetAtPath<GameObject>(file);
            if(!model || row.level!=i) throw new InvalidDataException(file);
            var filter=model.GetComponentsInChildren<MeshFilter>(true).Single();
            var mesh=filter.sharedMesh;
            var renderer=filter.GetComponent<MeshRenderer>();
            if(!mesh || !renderer || !mesh.HasVertexAttribute(UnityEngine.Rendering.VertexAttribute.TexCoord0)
               || renderer.sharedMaterials.Length!=row.materials || renderer.sharedMaterials.Any(m=>!m))
                throw new InvalidDataException("UV or materials: "+file);
            long indices=0;
            for(int sub=0;sub<mesh.subMeshCount;sub++){
                if(mesh.GetTopology(sub)!=MeshTopology.Triangles) throw new InvalidDataException(file);
                indices+=mesh.GetIndexCount(sub);
            }
            if(indices!=3L*row.triangles) throw new InvalidDataException("Triangles: "+file);
        }
        Debug.Log("GDM: three FBX meshes matched triangle counts, UV0 and material slot checks");
    }
}
#endif
