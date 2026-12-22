using System;
using System.Collections.Generic;
namespace GameDevMaster {
 public struct Point {
  public float X,Y;
  public Point(float x,float y){X=x;Y=y;}
  public void Move(float x,float y,float speed,float dt){
   float f=speed*dt/(float)Math.Max(1,Math.Sqrt(x*x+y*y));
   X+=x*f; Y+=y*f;
  }
  public void Chase(Point target,float speed,float dt){
   float x=target.X-X,y=target.Y-Y,d=(float)Math.Sqrt(x*x+y*y);
   if(d>0 && speed>0) Move(x/d,y/d,speed,Math.Min(dt,d/speed));
  }
  public void Follow(Point target,float k,float dt){
   float a=1-(float)Math.Exp(-k*dt);
   X+=(target.X-X)*a; Y+=(target.Y-Y)*a;
  }
 }
 public sealed class Bag {
  public int Count {get;private set;}
  readonly int capacity;
  public Bag(int cap){if(cap<0)throw new ArgumentOutOfRangeException();capacity=cap;}
  public bool Change(int n){
   long next=(long)Count+n;
   if(next<0||next>capacity)return false;
   Count=(int)next;return true;
  }
 }
 public sealed class Health {
  public int Hp {get;private set;}
  public Health(int hp){Hp=Math.Max(0,hp);}
  public bool Hit(int n){if(n<=0||Hp==0)return false;Hp=Math.Max(0,Hp-n);return Hp==0;}
 }
 public sealed class Channel<T> {
  public event Action<T> Received;
  public void Send(T value){Received?.Invoke(value);}
 }
 public enum Phase { Play, Pause, End }
 public sealed class Flow {
  public Phase State {get;private set;}
  public bool Go(Phase next){
   if(next==State || !Enum.IsDefined(typeof(Phase),next) || (State!=Phase.Play && next!=Phase.Play))return false;
   State=next;return true;
  }
 }
 public sealed class Pool<T> where T:class,new(){
  readonly Stack<T> free=new Stack<T>();
  readonly HashSet<T> used=new HashSet<T>();
  public T Take(Action<T> reset){
   T item=free.Count>0?free.Pop():new T();reset(item);used.Add(item);return item;
  }
  public bool Release(T item){if(!used.Remove(item))return false;free.Push(item);return true;}
 }
 public sealed class Profile {
  public int Best {get;private set;}
  public int Volume {get;private set;}
  public Profile(int best=0,int volume=40){Best=Math.Max(0,best);Volume=Math.Max(0,Math.Min(100,volume));}
  public void Play(Action<float> output){if(Volume>0)output(Volume/100f);}
  public string Encode(){return "1|"+Best+"|"+Volume;}
  public static Profile Decode(string raw){
   var a=(raw??"").Split('|');int b,v;
   return a.Length==3&&a[0]=="1"&&int.TryParse(a[1],out b)&&int.TryParse(a[2],out v)?new Profile(b,v):new Profile();
  }
 }
}
