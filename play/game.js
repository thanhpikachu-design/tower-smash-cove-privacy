//region block: polyfills
(function () {
  if (typeof globalThis === 'object')
    return;
  Object.defineProperty(Object.prototype, '__magic__', {get: function () {
    return this;
  }, configurable: true});
  __magic__.globalThis = __magic__;
  delete Object.prototype.__magic__;
}());
if (typeof Math.imul === 'undefined') {
  Math.imul = function imul(a, b) {
    return (a & 4.29490176E9) * (b & 65535) + (a & 65535) * (b | 0) | 0;
  };
}
if (typeof ArrayBuffer.isView === 'undefined') {
  ArrayBuffer.isView = function (a) {
    return a != null && a.__proto__ != null && a.__proto__.__proto__ === Int8Array.prototype.__proto__;
  };
}
if (typeof Array.prototype.fill === 'undefined') {
  // Polyfill from https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/fill#Polyfill
  Object.defineProperty(Array.prototype, 'fill', {value: function (value) {
    // Steps 1-2.
    if (this == null) {
      throw new TypeError('this is null or not defined');
    }
    var O = Object(this); // Steps 3-5.
    var len = O.length >>> 0; // Steps 6-7.
    var start = arguments[1];
    var relativeStart = start >> 0; // Step 8.
    var k = relativeStart < 0 ? Math.max(len + relativeStart, 0) : Math.min(relativeStart, len); // Steps 9-10.
    var end = arguments[2];
    var relativeEnd = end === undefined ? len : end >> 0; // Step 11.
    var finalValue = relativeEnd < 0 ? Math.max(len + relativeEnd, 0) : Math.min(relativeEnd, len); // Step 12.
    while (k < finalValue) {
      O[k] = value;
      k++;
    }
    ; // Step 13.
    return O;
  }});
}
[Int8Array, Int16Array, Uint16Array, Int32Array, Float32Array, Float64Array].forEach(function (TypedArray) {
  if (typeof TypedArray.prototype.fill === 'undefined') {
    Object.defineProperty(TypedArray.prototype, 'fill', {value: Array.prototype.fill});
  }
});
[Int8Array, Int16Array, Uint16Array, Int32Array, Float32Array, Float64Array].forEach(function (TypedArray) {
  if (typeof TypedArray.prototype.sort === 'undefined') {
    Object.defineProperty(TypedArray.prototype, 'sort', {value: function (compareFunction) {
      compareFunction = compareFunction || function (a, b) {
        if (a < b)
          return -1;
        if (a > b)
          return 1;
        if (a === b) {
          if (a !== 0)
            return 0;
          var ia = 1 / a;
          return ia === 1 / b ? 0 : ia < 0 ? -1 : 1;
        }
        return a !== a ? b !== b ? 0 : 1 : -1;
      };
      return Array.prototype.sort.call(this, compareFunction || totalOrderComparator);
    }});
  }
});
if (typeof Math.clz32 === 'undefined') {
  Math.clz32 = function (log, LN2) {
    return function (x) {
      var asUint = x >>> 0;
      if (asUint === 0) {
        return 32;
      }
      return 31 - (log(asUint) / LN2 | 0) | 0; // the "| 0" acts like math.floor
    };
  }(Math.log, Math.LN2);
}
//endregion
(function (factory) {
  if (typeof define === 'function' && define.amd)
    define(['exports'], factory);
  else if (typeof exports === 'object')
    factory(module.exports);
  else
    globalThis['TowerSmashCove:web'] = factory(typeof globalThis['TowerSmashCove:web'] === 'undefined' ? {} : globalThis['TowerSmashCove:web']);
}(function (_) {
  'use strict';
  //region block: imports
  var imul = Math.imul;
  var isView = ArrayBuffer.isView;
  var clz32 = Math.clz32;
  //endregion
  //region block: pre-declaration
  initMetadataForInterface(CharSequence, 'CharSequence');
  initMetadataForClass(Number_0, 'Number');
  initMetadataForClass(asIterable$$inlined$Iterable$1);
  initMetadataForCompanion(Companion);
  initMetadataForClass(Char, 'Char');
  initMetadataForInterface(Collection, 'Collection');
  initMetadataForInterface(KtSet, 'Set', VOID, VOID, [Collection]);
  initMetadataForInterface(KtList, 'List', VOID, VOID, [Collection]);
  initMetadataForInterface(Entry, 'Entry');
  initMetadataForInterface(KtMap, 'Map');
  initMetadataForCompanion(Companion_0);
  initMetadataForClass(Enum, 'Enum');
  initMetadataForCompanion(Companion_1);
  initMetadataForClass(Long, 'Long', VOID, Number_0);
  initMetadataForInterface(FunctionAdapter, 'FunctionAdapter');
  initMetadataForObject(DoubleCompanionObject, 'DoubleCompanionObject');
  initMetadataForObject(Digit, 'Digit');
  initMetadataForInterface(Comparator, 'Comparator');
  initMetadataForObject(Unit, 'Unit');
  initMetadataForClass(AbstractCollection, 'AbstractCollection', VOID, VOID, [Collection]);
  initMetadataForClass(AbstractMutableCollection, 'AbstractMutableCollection', VOID, AbstractCollection, [Collection]);
  initMetadataForClass(IteratorImpl, 'IteratorImpl');
  initMetadataForClass(ListIteratorImpl, 'ListIteratorImpl', VOID, IteratorImpl);
  initMetadataForClass(AbstractMutableList, 'AbstractMutableList', VOID, AbstractMutableCollection, [Collection, KtList]);
  initMetadataForClass(AbstractMap, 'AbstractMap', VOID, VOID, [KtMap]);
  initMetadataForClass(AbstractMutableMap, 'AbstractMutableMap', VOID, AbstractMap, [KtMap]);
  initMetadataForClass(AbstractMutableSet, 'AbstractMutableSet', VOID, AbstractMutableCollection, [KtSet, Collection]);
  initMetadataForCompanion(Companion_2);
  initMetadataForInterface(RandomAccess, 'RandomAccess');
  initMetadataForClass(ArrayList, 'ArrayList', ArrayList_init_$Create$, AbstractMutableList, [Collection, KtList, RandomAccess]);
  initMetadataForClass(HashMap, 'HashMap', HashMap_init_$Create$, AbstractMutableMap, [KtMap]);
  initMetadataForClass(HashMapValues, 'HashMapValues', VOID, AbstractMutableCollection, [Collection]);
  initMetadataForClass(HashMapEntrySetBase, 'HashMapEntrySetBase', VOID, AbstractMutableSet, [KtSet, Collection]);
  initMetadataForClass(HashMapEntrySet, 'HashMapEntrySet', VOID, HashMapEntrySetBase);
  initMetadataForClass(HashMapValuesDefault$iterator$1);
  initMetadataForClass(HashMapValuesDefault, 'HashMapValuesDefault', VOID, AbstractMutableCollection);
  initMetadataForClass(HashSet, 'HashSet', HashSet_init_$Create$, AbstractMutableSet, [KtSet, Collection]);
  initMetadataForCompanion(Companion_3);
  initMetadataForClass(Itr, 'Itr');
  initMetadataForClass(KeysItr, 'KeysItr', VOID, Itr);
  initMetadataForClass(ValuesItr, 'ValuesItr', VOID, Itr);
  initMetadataForClass(EntriesItr, 'EntriesItr', VOID, Itr);
  initMetadataForClass(EntryRef, 'EntryRef', VOID, VOID, [Entry]);
  function containsAllEntries(m) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(m, Collection)) {
        tmp = m.p();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = m.f();
      while (_iterator__ex2g4s.g()) {
        var element = _iterator__ex2g4s.h();
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        var entry = element;
        var tmp_0;
        if (!(entry == null) ? isInterface(entry, Entry) : false) {
          tmp_0 = this.j6(entry);
        } else {
          tmp_0 = false;
        }
        if (!tmp_0) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  }
  initMetadataForInterface(InternalMap, 'InternalMap');
  initMetadataForClass(InternalHashMap, 'InternalHashMap', InternalHashMap_init_$Create$, VOID, [InternalMap]);
  initMetadataForClass(LinkedHashSet, 'LinkedHashSet', LinkedHashSet_init_$Create$, HashSet, [KtSet, Collection]);
  initMetadataForClass(Exception, 'Exception', Exception_init_$Create$, Error);
  initMetadataForClass(RuntimeException, 'RuntimeException', RuntimeException_init_$Create$, Exception);
  initMetadataForClass(UnsupportedOperationException, 'UnsupportedOperationException', UnsupportedOperationException_init_$Create$, RuntimeException);
  initMetadataForClass(IllegalArgumentException, 'IllegalArgumentException', IllegalArgumentException_init_$Create$, RuntimeException);
  initMetadataForClass(NoSuchElementException, 'NoSuchElementException', NoSuchElementException_init_$Create$, RuntimeException);
  initMetadataForClass(IndexOutOfBoundsException, 'IndexOutOfBoundsException', IndexOutOfBoundsException_init_$Create$, RuntimeException);
  initMetadataForClass(IllegalStateException, 'IllegalStateException', IllegalStateException_init_$Create$, RuntimeException);
  initMetadataForClass(ConcurrentModificationException, 'ConcurrentModificationException', ConcurrentModificationException_init_$Create$, RuntimeException);
  initMetadataForClass(ArithmeticException, 'ArithmeticException', ArithmeticException_init_$Create$, RuntimeException);
  initMetadataForClass(UninitializedPropertyAccessException, 'UninitializedPropertyAccessException', UninitializedPropertyAccessException_init_$Create$, RuntimeException);
  initMetadataForClass(NumberFormatException, 'NumberFormatException', NumberFormatException_init_$Create$, IllegalArgumentException);
  initMetadataForClass(Error_0, 'Error', Error_init_$Create$, Error);
  initMetadataForClass(AssertionError, 'AssertionError', AssertionError_init_$Create$, Error_0);
  initMetadataForClass(NoWhenBranchMatchedException, 'NoWhenBranchMatchedException', NoWhenBranchMatchedException_init_$Create$, RuntimeException);
  initMetadataForClass(NullPointerException, 'NullPointerException', NullPointerException_init_$Create$, RuntimeException);
  initMetadataForClass(ClassCastException, 'ClassCastException', ClassCastException_init_$Create$, RuntimeException);
  initMetadataForClass(KClassImpl, 'KClassImpl');
  initMetadataForClass(PrimitiveKClassImpl, 'PrimitiveKClassImpl', VOID, KClassImpl);
  initMetadataForObject(NothingKClassImpl, 'NothingKClassImpl', VOID, KClassImpl);
  initMetadataForInterface(KProperty0, 'KProperty0');
  initMetadataForClass(StringBuilder, 'StringBuilder', StringBuilder_init_$Create$_0, VOID, [CharSequence]);
  initMetadataForCompanion(Companion_4);
  initMetadataForClass(sam$kotlin_Comparator$0, 'sam$kotlin_Comparator$0', VOID, VOID, [Comparator, FunctionAdapter]);
  initMetadataForClass(DurationUnit, 'DurationUnit', VOID, Enum);
  initMetadataForObject(MonotonicTimeSource, 'MonotonicTimeSource');
  initMetadataForClass(Reading, 'Reading');
  initMetadataForClass(HrTimeSource, 'HrTimeSource');
  initMetadataForClass(PerformanceTimeSource, 'PerformanceTimeSource');
  initMetadataForObject(DateNowTimeSource, 'DateNowTimeSource');
  initMetadataForClass(IteratorImpl_0, 'IteratorImpl');
  initMetadataForClass(ListIteratorImpl_0, 'ListIteratorImpl', VOID, IteratorImpl_0);
  initMetadataForCompanion(Companion_5);
  initMetadataForClass(AbstractList, 'AbstractList', VOID, AbstractCollection, [KtList]);
  initMetadataForCompanion(Companion_6);
  initMetadataForCompanion(Companion_7);
  initMetadataForCompanion(Companion_8);
  initMetadataForClass(ArrayDeque, 'ArrayDeque', ArrayDeque_init_$Create$, AbstractMutableList);
  initMetadataForObject(EmptyList, 'EmptyList', VOID, VOID, [KtList, RandomAccess]);
  initMetadataForObject(EmptyIterator, 'EmptyIterator');
  initMetadataForInterface(MapWithDefault, 'MapWithDefault', VOID, VOID, [KtMap]);
  initMetadataForClass(IntIterator, 'IntIterator');
  initMetadataForClass(TransformingSequence$iterator$1);
  initMetadataForClass(TransformingSequence, 'TransformingSequence');
  initMetadataForClass(FilteringSequence$iterator$1);
  initMetadataForClass(FilteringSequence, 'FilteringSequence');
  initMetadataForObject(EmptySet, 'EmptySet', VOID, VOID, [KtSet]);
  initMetadataForClass(EnumEntriesList, 'EnumEntriesList', VOID, AbstractList, [KtList, RandomAccess]);
  initMetadataForClass(Random, 'Random');
  initMetadataForObject(Default, 'Default', VOID, Random);
  initMetadataForCompanion(Companion_9);
  initMetadataForClass(XorWowRandom, 'XorWowRandom', VOID, Random);
  initMetadataForCompanion(Companion_10);
  initMetadataForClass(IntProgression, 'IntProgression');
  initMetadataForClass(IntRange, 'IntRange', VOID, IntProgression);
  initMetadataForClass(IntProgressionIterator, 'IntProgressionIterator', VOID, IntIterator);
  initMetadataForCompanion(Companion_11);
  initMetadataForObject(State, 'State');
  initMetadataForClass(LinesIterator, 'LinesIterator');
  initMetadataForClass(DelimitedRangesSequence$iterator$1);
  initMetadataForClass(DelimitedRangesSequence, 'DelimitedRangesSequence');
  initMetadataForClass(lineSequence$$inlined$Sequence$1);
  initMetadataForCompanion(Companion_12);
  initMetadataForClass(Duration, 'Duration');
  function compareTo(other) {
    return Duration__compareTo_impl_pchp0f(this.hb(other), Companion_getInstance_12().p7_1);
  }
  initMetadataForInterface(ComparableTimeMark, 'ComparableTimeMark');
  initMetadataForClass(ValueTimeMark, 'ValueTimeMark', VOID, VOID, [ComparableTimeMark]);
  initMetadataForObject(Monotonic, 'Monotonic');
  initMetadataForClass(UnsafeLazyImpl, 'UnsafeLazyImpl');
  initMetadataForObject(UNINITIALIZED_VALUE, 'UNINITIALIZED_VALUE');
  initMetadataForClass(Pair, 'Pair');
  initMetadataForObject(Bots, 'Bots');
  initMetadataForClass(Feast, 'Feast');
  initMetadataForClass(Festivals, 'Festivals');
  initMetadataForCompanion(Companion_13);
  initMetadataForClass(Fest, 'Fest');
  initMetadataForCompanion(Companion_14);
  initMetadataForClass(Game, 'Game');
  initMetadataForClass(Hud, 'Hud', Hud);
  initMetadataForClass(Phase, 'Phase', VOID, Enum);
  initMetadataForClass(Note, 'Note', VOID, Enum);
  initMetadataForClass(Gift, 'Gift');
  initMetadataForClass(Tool, 'Tool', VOID, Enum);
  initMetadataForClass(Save, 'Save');
  initMetadataForClass(Mode, 'Mode', VOID, Enum);
  initMetadataForClass(StreakDay, 'StreakDay');
  initMetadataForClass(Deal, 'Deal');
  initMetadataForCompanion(Companion_15);
  initMetadataForClass(Bay, 'Bay');
  initMetadataForClass(Prop, 'Prop');
  initMetadataForClass(Stain, 'Stain');
  initMetadataForClass(Ring, 'Ring');
  initMetadataForCompanion(Companion_16);
  initMetadataForClass(Fx, 'Fx', Fx);
  initMetadataForObject(Glyphs, 'Glyphs');
  initMetadataForClass(Blend, 'Blend', VOID, Enum);
  initMetadataForClass(Cull, 'Cull', VOID, Enum);
  initMetadataForClass(Batch, 'Batch');
  initMetadataForClass(Program, 'Program');
  initMetadataForCompanion(Companion_17);
  initMetadataForClass(Shape, 'Shape');
  initMetadataForObject(M4, 'M4');
  initMetadataForClass(Look, 'Look');
  initMetadataForCompanion(Companion_18);
  initMetadataForClass(Scene, 'Scene');
  initMetadataForClass(Thing, 'Thing');
  initMetadataForClass(Kind, 'Kind', VOID, Enum);
  initMetadataForObject(Shaders, 'Shaders');
  initMetadataForClass(Skin, 'Skin');
  initMetadataForClass(Deco, 'Deco');
  initMetadataForClass(Air, 'Air');
  initMetadataForClass(Drift, 'Drift', VOID, Enum);
  initMetadataForClass(Solid, 'Solid', Solid);
  initMetadataForClass(SplittableRandom, 'SplittableRandom');
  initMetadataForClass(ByteReader, 'ByteReader');
  initMetadataForCompanion(Companion_19);
  initMetadataForClass(Mat, 'Mat', VOID, Enum);
  initMetadataForClass(Book, 'Book');
  initMetadataForObject(Pack, 'Pack');
  initMetadataForClass(Level, 'Level');
  initMetadataForClass(Piece, 'Piece');
  initMetadataForClass(Stand, 'Stand');
  initMetadataForObject(Turn, 'Turn');
  initMetadataForClass(Touch, 'Touch');
  initMetadataForCompanion(Companion_20);
  initMetadataForClass(World, 'World', World);
  initMetadataForClass(Cue, 'Cue', VOID, Enum);
  initMetadataForClass(Ball, 'Ball', Ball);
  initMetadataForCompanion(Companion_21);
  initMetadataForClass(Siege, 'Siege');
  initMetadataForClass(Rule, 'Rule', VOID, Enum);
  initMetadataForClass(Shot, 'Shot', VOID, Enum);
  initMetadataForClass(Cues, 'Cues', Cues);
  initMetadataForObject(Ease, 'Ease');
  initMetadataForClass(Kept, 'Kept');
  initMetadataForClass(run$host$1);
  initMetadataForClass(Mesh, 'Mesh');
  initMetadataForClass(WebGpu, 'WebGpu');
  //endregion
  function CharSequence() {
  }
  function Number_0() {
  }
  function throwUninitializedPropertyAccessException(name) {
    throw UninitializedPropertyAccessException_init_$Create$_0('lateinit property ' + name + ' has not been initialized');
  }
  function indexOf(_this__u8e3s4, element) {
    if (element == null) {
      var inductionVariable = 0;
      var last = _this__u8e3s4.length - 1 | 0;
      if (inductionVariable <= last)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (_this__u8e3s4[index] == null) {
            return index;
          }
        }
         while (inductionVariable <= last);
    } else {
      var inductionVariable_0 = 0;
      var last_0 = _this__u8e3s4.length - 1 | 0;
      if (inductionVariable_0 <= last_0)
        do {
          var index_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (equals(element, _this__u8e3s4[index_0])) {
            return index_0;
          }
        }
         while (inductionVariable_0 <= last_0);
    }
    return -1;
  }
  function get_lastIndex(_this__u8e3s4) {
    return _this__u8e3s4.length - 1 | 0;
  }
  function joinToString(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    return joinTo(_this__u8e3s4, StringBuilder_init_$Create$_0(), separator, prefix, postfix, limit, truncated, transform).toString();
  }
  function joinTo(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    buffer.d(prefix);
    var count = 0;
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    $l$loop: while (inductionVariable < last) {
      var element = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      count = count + 1 | 0;
      if (count > 1) {
        buffer.d(separator);
      }
      if (limit < 0 || count <= limit) {
        appendElement(buffer, element, transform);
      } else
        break $l$loop;
    }
    if (limit >= 0 && count > limit) {
      buffer.d(truncated);
    }
    buffer.d(postfix);
    return buffer;
  }
  function filterNotNull(_this__u8e3s4) {
    return filterNotNullTo(_this__u8e3s4, ArrayList_init_$Create$());
  }
  function filterNotNullTo(_this__u8e3s4, destination) {
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    while (inductionVariable < last) {
      var element = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      if (!(element == null)) {
        destination.e(element);
      }
    }
    return destination;
  }
  function sortedArray(_this__u8e3s4) {
    // Inline function 'kotlin.collections.isEmpty' call
    if (_this__u8e3s4.length === 0)
      return _this__u8e3s4;
    // Inline function 'kotlin.collections.copyOf' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.apply' call
    var this_0 = _this__u8e3s4.slice();
    sort(this_0);
    return this_0;
  }
  function average(_this__u8e3s4) {
    var sum = 0.0;
    var count = 0;
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    while (inductionVariable < last) {
      var element = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      sum = sum + element;
      count = count + 1 | 0;
    }
    return count === 0 ? NaN : sum / count;
  }
  function getOrNull(_this__u8e3s4, index) {
    return (0 <= index ? index <= (_this__u8e3s4.length - 1 | 0) : false) ? _this__u8e3s4[index] : null;
  }
  function single(_this__u8e3s4) {
    var tmp;
    switch (_this__u8e3s4.length) {
      case 0:
        throw NoSuchElementException_init_$Create$_0('Array is empty.');
      case 1:
        tmp = _this__u8e3s4[0];
        break;
      default:
        throw IllegalArgumentException_init_$Create$_0('Array has more than one element.');
    }
    return tmp;
  }
  function toCollection(_this__u8e3s4, destination) {
    var inductionVariable = 0;
    var last = _this__u8e3s4.length;
    while (inductionVariable < last) {
      var item = _this__u8e3s4[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      destination.e(item);
    }
    return destination;
  }
  function joinToString_0(_this__u8e3s4, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    return joinTo_0(_this__u8e3s4, StringBuilder_init_$Create$_0(), separator, prefix, postfix, limit, truncated, transform).toString();
  }
  function joinTo_0(_this__u8e3s4, buffer, separator, prefix, postfix, limit, truncated, transform) {
    separator = separator === VOID ? ', ' : separator;
    prefix = prefix === VOID ? '' : prefix;
    postfix = postfix === VOID ? '' : postfix;
    limit = limit === VOID ? -1 : limit;
    truncated = truncated === VOID ? '...' : truncated;
    transform = transform === VOID ? null : transform;
    buffer.d(prefix);
    var count = 0;
    var _iterator__ex2g4s = _this__u8e3s4.f();
    $l$loop: while (_iterator__ex2g4s.g()) {
      var element = _iterator__ex2g4s.h();
      count = count + 1 | 0;
      if (count > 1) {
        buffer.d(separator);
      }
      if (limit < 0 || count <= limit) {
        appendElement(buffer, element, transform);
      } else
        break $l$loop;
    }
    if (limit >= 0 && count > limit) {
      buffer.d(truncated);
    }
    buffer.d(postfix);
    return buffer;
  }
  function plus(_this__u8e3s4, elements) {
    if (isInterface(elements, Collection)) {
      var result = ArrayList_init_$Create$_0(_this__u8e3s4.i() + elements.i() | 0);
      result.m(_this__u8e3s4);
      result.m(elements);
      return result;
    } else {
      var result_0 = ArrayList_init_$Create$_1(_this__u8e3s4);
      addAll(result_0, elements);
      return result_0;
    }
  }
  function distinct(_this__u8e3s4) {
    return toList(toMutableSet(_this__u8e3s4));
  }
  function toMutableSet(_this__u8e3s4) {
    var tmp;
    if (isInterface(_this__u8e3s4, Collection)) {
      tmp = LinkedHashSet_init_$Create$_0(_this__u8e3s4);
    } else {
      tmp = toCollection_0(_this__u8e3s4, LinkedHashSet_init_$Create$());
    }
    return tmp;
  }
  function toList(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection)) {
      var tmp;
      switch (_this__u8e3s4.i()) {
        case 0:
          tmp = emptyList();
          break;
        case 1:
          var tmp_0;
          if (isInterface(_this__u8e3s4, KtList)) {
            tmp_0 = _this__u8e3s4.n(0);
          } else {
            tmp_0 = _this__u8e3s4.f().h();
          }

          tmp = listOf(tmp_0);
          break;
        default:
          tmp = toMutableList(_this__u8e3s4);
          break;
      }
      return tmp;
    }
    return optimizeReadOnlyList(toMutableList_0(_this__u8e3s4));
  }
  function toCollection_0(_this__u8e3s4, destination) {
    var _iterator__ex2g4s = _this__u8e3s4.f();
    while (_iterator__ex2g4s.g()) {
      var item = _iterator__ex2g4s.h();
      destination.e(item);
    }
    return destination;
  }
  function toMutableList(_this__u8e3s4) {
    return ArrayList_init_$Create$_1(_this__u8e3s4);
  }
  function toMutableList_0(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection))
      return toMutableList(_this__u8e3s4);
    return toCollection_0(_this__u8e3s4, ArrayList_init_$Create$());
  }
  function toSet(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, Collection)) {
      var tmp;
      switch (_this__u8e3s4.i()) {
        case 0:
          tmp = emptySet();
          break;
        case 1:
          var tmp_0;
          if (isInterface(_this__u8e3s4, KtList)) {
            tmp_0 = _this__u8e3s4.n(0);
          } else {
            tmp_0 = _this__u8e3s4.f().h();
          }

          tmp = setOf(tmp_0);
          break;
        default:
          tmp = toCollection_0(_this__u8e3s4, LinkedHashSet_init_$Create$_1(mapCapacity(_this__u8e3s4.i())));
          break;
      }
      return tmp;
    }
    return optimizeReadOnlySet(toCollection_0(_this__u8e3s4, LinkedHashSet_init_$Create$()));
  }
  function maxOrNull(_this__u8e3s4) {
    var iterator = _this__u8e3s4.f();
    if (!iterator.g())
      return null;
    var max = iterator.h();
    while (iterator.g()) {
      var e = iterator.h();
      if (compareTo_0(max, e) < 0)
        max = e;
    }
    return max;
  }
  function getOrNull_0(_this__u8e3s4, index) {
    return (0 <= index ? index < _this__u8e3s4.i() : false) ? _this__u8e3s4.n(index) : null;
  }
  function plus_0(_this__u8e3s4, elements) {
    var result = ArrayList_init_$Create$_0(_this__u8e3s4.i() + elements.length | 0);
    result.m(_this__u8e3s4);
    addAll_0(result, elements);
    return result;
  }
  function drop(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      var message = 'Requested element count ' + n + ' is less than zero.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    if (n === 0)
      return toList(_this__u8e3s4);
    var list;
    if (isInterface(_this__u8e3s4, Collection)) {
      var resultSize = _this__u8e3s4.i() - n | 0;
      if (resultSize <= 0)
        return emptyList();
      if (resultSize === 1)
        return listOf(last_0(_this__u8e3s4));
      list = ArrayList_init_$Create$_0(resultSize);
      if (isInterface(_this__u8e3s4, KtList)) {
        if (isInterface(_this__u8e3s4, RandomAccess)) {
          var inductionVariable = n;
          var last = _this__u8e3s4.i();
          if (inductionVariable < last)
            do {
              var index = inductionVariable;
              inductionVariable = inductionVariable + 1 | 0;
              list.e(_this__u8e3s4.n(index));
            }
             while (inductionVariable < last);
        } else {
          // Inline function 'kotlin.collections.iterator' call
          var _iterator__ex2g4s = _this__u8e3s4.o(n);
          while (_iterator__ex2g4s.g()) {
            var item = _iterator__ex2g4s.h();
            list.e(item);
          }
        }
        return list;
      }
    } else {
      list = ArrayList_init_$Create$();
    }
    var count = 0;
    var _iterator__ex2g4s_0 = _this__u8e3s4.f();
    while (_iterator__ex2g4s_0.g()) {
      var item_0 = _iterator__ex2g4s_0.h();
      if (count >= n)
        list.e(item_0);
      else {
        count = count + 1 | 0;
      }
    }
    return optimizeReadOnlyList(list);
  }
  function random(_this__u8e3s4, random) {
    if (_this__u8e3s4.p())
      throw NoSuchElementException_init_$Create$_0('Collection is empty.');
    return elementAt(_this__u8e3s4, random.q(_this__u8e3s4.i()));
  }
  function last(_this__u8e3s4) {
    if (_this__u8e3s4.p())
      throw NoSuchElementException_init_$Create$_0('List is empty.');
    return _this__u8e3s4.n(get_lastIndex_0(_this__u8e3s4));
  }
  function take(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      var message = 'Requested element count ' + n + ' is less than zero.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    if (n === 0)
      return emptyList();
    if (isInterface(_this__u8e3s4, Collection)) {
      if (n >= _this__u8e3s4.i())
        return toList(_this__u8e3s4);
      if (n === 1)
        return listOf(first(_this__u8e3s4));
    }
    var count = 0;
    var list = ArrayList_init_$Create$_0(n);
    var _iterator__ex2g4s = _this__u8e3s4.f();
    $l$loop: while (_iterator__ex2g4s.g()) {
      var item = _iterator__ex2g4s.h();
      list.e(item);
      count = count + 1 | 0;
      if (count === n)
        break $l$loop;
    }
    return optimizeReadOnlyList(list);
  }
  function last_0(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, KtList))
      return last(_this__u8e3s4);
    else {
      var iterator = _this__u8e3s4.f();
      if (!iterator.g())
        throw NoSuchElementException_init_$Create$_0('Collection is empty.');
      var last_0 = iterator.h();
      while (iterator.g())
        last_0 = iterator.h();
      return last_0;
    }
  }
  function elementAt(_this__u8e3s4, index) {
    if (isInterface(_this__u8e3s4, KtList))
      return _this__u8e3s4.n(index);
    return elementAtOrElse(_this__u8e3s4, index, elementAt$lambda(index));
  }
  function first(_this__u8e3s4) {
    if (isInterface(_this__u8e3s4, KtList))
      return first_0(_this__u8e3s4);
    else {
      var iterator = _this__u8e3s4.f();
      if (!iterator.g())
        throw NoSuchElementException_init_$Create$_0('Collection is empty.');
      return iterator.h();
    }
  }
  function elementAtOrElse(_this__u8e3s4, index, defaultValue) {
    if (isInterface(_this__u8e3s4, KtList)) {
      // Inline function 'kotlin.collections.getOrElse' call
      return (0 <= index ? index < _this__u8e3s4.i() : false) ? _this__u8e3s4.n(index) : defaultValue(index);
    }
    if (index < 0)
      return defaultValue(index);
    var iterator = _this__u8e3s4.f();
    var count = 0;
    while (iterator.g()) {
      var element = iterator.h();
      var _unary__edvuaz = count;
      count = _unary__edvuaz + 1 | 0;
      if (index === _unary__edvuaz)
        return element;
    }
    return defaultValue(index);
  }
  function first_0(_this__u8e3s4) {
    if (_this__u8e3s4.p())
      throw NoSuchElementException_init_$Create$_0('List is empty.');
    return _this__u8e3s4.n(0);
  }
  function elementAt$lambda($index) {
    return function (it) {
      throw IndexOutOfBoundsException_init_$Create$_0("Collection doesn't contain element at index " + $index + '.');
    };
  }
  function until(_this__u8e3s4, to) {
    if (to <= -2147483648)
      return Companion_getInstance_10().r_1;
    return numberRangeToNumber(_this__u8e3s4, to - 1 | 0);
  }
  function downTo(_this__u8e3s4, to) {
    return Companion_instance_11.s(_this__u8e3s4, to, -1);
  }
  function coerceAtMost(_this__u8e3s4, maximumValue) {
    return _this__u8e3s4 > maximumValue ? maximumValue : _this__u8e3s4;
  }
  function coerceAtLeast(_this__u8e3s4, minimumValue) {
    return _this__u8e3s4 < minimumValue ? minimumValue : _this__u8e3s4;
  }
  function coerceIn(_this__u8e3s4, minimumValue, maximumValue) {
    if (minimumValue > maximumValue)
      throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
    if (_this__u8e3s4 < minimumValue)
      return minimumValue;
    if (_this__u8e3s4 > maximumValue)
      return maximumValue;
    return _this__u8e3s4;
  }
  function coerceIn_0(_this__u8e3s4, minimumValue, maximumValue) {
    if (minimumValue > maximumValue)
      throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
    if (_this__u8e3s4 < minimumValue)
      return minimumValue;
    if (_this__u8e3s4 > maximumValue)
      return maximumValue;
    return _this__u8e3s4;
  }
  function coerceIn_1(_this__u8e3s4, minimumValue, maximumValue) {
    if (minimumValue > maximumValue)
      throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue + ' is less than minimum ' + minimumValue + '.');
    if (_this__u8e3s4 < minimumValue)
      return minimumValue;
    if (_this__u8e3s4 > maximumValue)
      return maximumValue;
    return _this__u8e3s4;
  }
  function coerceAtMost_0(_this__u8e3s4, maximumValue) {
    return _this__u8e3s4 > maximumValue ? maximumValue : _this__u8e3s4;
  }
  function coerceIn_2(_this__u8e3s4, minimumValue, maximumValue) {
    if (compare(minimumValue, maximumValue) > 0)
      throw IllegalArgumentException_init_$Create$_0('Cannot coerce value to an empty range: maximum ' + maximumValue.toString() + ' is less than minimum ' + minimumValue.toString() + '.');
    if (compare(_this__u8e3s4, minimumValue) < 0)
      return minimumValue;
    if (compare(_this__u8e3s4, maximumValue) > 0)
      return maximumValue;
    return _this__u8e3s4;
  }
  function toList_0(_this__u8e3s4) {
    var it = _this__u8e3s4.f();
    if (!it.g())
      return emptyList();
    var element = it.h();
    if (!it.g())
      return listOf(element);
    var dst = ArrayList_init_$Create$();
    dst.e(element);
    while (it.g()) {
      dst.e(it.h());
    }
    return dst;
  }
  function map(_this__u8e3s4, transform) {
    return new TransformingSequence(_this__u8e3s4, transform);
  }
  function filter(_this__u8e3s4, predicate) {
    return new FilteringSequence(_this__u8e3s4, true, predicate);
  }
  function asIterable(_this__u8e3s4) {
    // Inline function 'kotlin.collections.Iterable' call
    return new asIterable$$inlined$Iterable$1(_this__u8e3s4);
  }
  function asIterable$$inlined$Iterable$1($this_asIterable) {
    this.t_1 = $this_asIterable;
  }
  protoOf(asIterable$$inlined$Iterable$1).f = function () {
    return this.t_1.f();
  };
  function getOrNull_1(_this__u8e3s4, index) {
    return (0 <= index ? index <= (charSequenceLength(_this__u8e3s4) - 1 | 0) : false) ? charSequenceGet(_this__u8e3s4, index) : null;
  }
  function _Char___init__impl__6a9atx(value) {
    return value;
  }
  function _get_value__a43j40($this) {
    return $this;
  }
  function Char__compareTo_impl_ypi4mb($this, other) {
    return _get_value__a43j40($this) - _get_value__a43j40(other) | 0;
  }
  function Char__compareTo_impl_ypi4mb_0($this, other) {
    return Char__compareTo_impl_ypi4mb($this.u_1, other instanceof Char ? other.u_1 : THROW_CCE());
  }
  function Char__minus_impl_a2frrh($this, other) {
    return _get_value__a43j40($this) - _get_value__a43j40(other) | 0;
  }
  function Char__toInt_impl_vasixd($this) {
    return _get_value__a43j40($this);
  }
  function toString($this) {
    // Inline function 'kotlin.js.unsafeCast' call
    return String.fromCharCode(_get_value__a43j40($this));
  }
  function Char__equals_impl_x6719k($this, other) {
    if (!(other instanceof Char))
      return false;
    return _get_value__a43j40($this) === _get_value__a43j40(other.u_1);
  }
  function Char__hashCode_impl_otmys($this) {
    return _get_value__a43j40($this);
  }
  function Companion() {
    Companion_instance = this;
    this.v_1 = _Char___init__impl__6a9atx(0);
    this.w_1 = _Char___init__impl__6a9atx(65535);
    this.x_1 = _Char___init__impl__6a9atx(55296);
    this.y_1 = _Char___init__impl__6a9atx(56319);
    this.z_1 = _Char___init__impl__6a9atx(56320);
    this.a1_1 = _Char___init__impl__6a9atx(57343);
    this.b1_1 = _Char___init__impl__6a9atx(55296);
    this.c1_1 = _Char___init__impl__6a9atx(57343);
    this.d1_1 = 2;
    this.e1_1 = 16;
  }
  var Companion_instance;
  function Companion_getInstance() {
    if (Companion_instance == null)
      new Companion();
    return Companion_instance;
  }
  function Char(value) {
    Companion_getInstance();
    this.u_1 = value;
  }
  protoOf(Char).f1 = function (other) {
    return Char__compareTo_impl_ypi4mb(this.u_1, other);
  };
  protoOf(Char).g1 = function (other) {
    return Char__compareTo_impl_ypi4mb_0(this, other);
  };
  protoOf(Char).toString = function () {
    return toString(this.u_1);
  };
  protoOf(Char).equals = function (other) {
    return Char__equals_impl_x6719k(this.u_1, other);
  };
  protoOf(Char).hashCode = function () {
    return Char__hashCode_impl_otmys(this.u_1);
  };
  function Collection() {
  }
  function KtSet() {
  }
  function KtList() {
  }
  function Entry() {
  }
  function KtMap() {
  }
  function Companion_0() {
  }
  var Companion_instance_0;
  function Companion_getInstance_0() {
    return Companion_instance_0;
  }
  function Enum(name, ordinal) {
    this.q1_1 = name;
    this.r1_1 = ordinal;
  }
  protoOf(Enum).s1 = function (other) {
    return compareTo_0(this.r1_1, other.r1_1);
  };
  protoOf(Enum).g1 = function (other) {
    return this.s1(other instanceof Enum ? other : THROW_CCE());
  };
  protoOf(Enum).equals = function (other) {
    return this === other;
  };
  protoOf(Enum).hashCode = function () {
    return identityHashCode(this);
  };
  protoOf(Enum).toString = function () {
    return this.q1_1;
  };
  function toString_0(_this__u8e3s4) {
    var tmp1_elvis_lhs = _this__u8e3s4 == null ? null : toString_1(_this__u8e3s4);
    return tmp1_elvis_lhs == null ? 'null' : tmp1_elvis_lhs;
  }
  function Companion_1() {
    Companion_instance_1 = this;
    this.t1_1 = new Long(0, -2147483648);
    this.u1_1 = new Long(-1, 2147483647);
    this.v1_1 = 8;
    this.w1_1 = 64;
  }
  var Companion_instance_1;
  function Companion_getInstance_1() {
    if (Companion_instance_1 == null)
      new Companion_1();
    return Companion_instance_1;
  }
  function Long(low, high) {
    Companion_getInstance_1();
    Number_0.call(this);
    this.x1_1 = low;
    this.y1_1 = high;
  }
  protoOf(Long).z1 = function (other) {
    return compare(this, other);
  };
  protoOf(Long).g1 = function (other) {
    return this.z1(other instanceof Long ? other : THROW_CCE());
  };
  protoOf(Long).toString = function () {
    return toStringImpl(this, 10);
  };
  protoOf(Long).equals = function (other) {
    var tmp;
    if (other instanceof Long) {
      tmp = equalsLong(this, other);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(Long).hashCode = function () {
    return hashCode(this);
  };
  protoOf(Long).valueOf = function () {
    return toNumber(this);
  };
  function abs(_this__u8e3s4) {
    var tmp;
    // Inline function 'kotlin.js.internal.isNegative' call
    if (_this__u8e3s4 < 0) {
      // Inline function 'kotlin.js.internal.unaryMinus' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = -_this__u8e3s4;
    } else {
      tmp = _this__u8e3s4;
    }
    return tmp;
  }
  function FunctionAdapter() {
  }
  function booleanArray(size) {
    var tmp0 = 'BooleanArray';
    // Inline function 'withType' call
    var array = fillArrayVal(Array(size), false);
    array.$type$ = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    return array;
  }
  function fillArrayVal(array, initValue) {
    var inductionVariable = 0;
    var last = array.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        array[i] = initValue;
      }
       while (!(i === last));
    return array;
  }
  function charArrayOf(arr) {
    var tmp0 = 'CharArray';
    // Inline function 'withType' call
    var array = new Uint16Array(arr);
    array.$type$ = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    return array;
  }
  function get_buf() {
    _init_properties_bitUtils_kt__nfcg4k();
    return buf;
  }
  var buf;
  function get_bufFloat64() {
    _init_properties_bitUtils_kt__nfcg4k();
    return bufFloat64;
  }
  var bufFloat64;
  function get_bufFloat32() {
    _init_properties_bitUtils_kt__nfcg4k();
    return bufFloat32;
  }
  var bufFloat32;
  function get_bufInt32() {
    _init_properties_bitUtils_kt__nfcg4k();
    return bufInt32;
  }
  var bufInt32;
  function get_lowIndex() {
    _init_properties_bitUtils_kt__nfcg4k();
    return lowIndex;
  }
  var lowIndex;
  function get_highIndex() {
    _init_properties_bitUtils_kt__nfcg4k();
    return highIndex;
  }
  var highIndex;
  function floatToRawBits(value) {
    _init_properties_bitUtils_kt__nfcg4k();
    get_bufFloat32()[0] = value;
    return get_bufInt32()[0];
  }
  function doubleFromBits(value) {
    _init_properties_bitUtils_kt__nfcg4k();
    get_bufInt32()[get_lowIndex()] = value.x1_1;
    get_bufInt32()[get_highIndex()] = value.y1_1;
    return get_bufFloat64()[0];
  }
  function doubleToRawBits(value) {
    _init_properties_bitUtils_kt__nfcg4k();
    get_bufFloat64()[0] = value;
    return new Long(get_bufInt32()[get_lowIndex()], get_bufInt32()[get_highIndex()]);
  }
  function getNumberHashCode(obj) {
    _init_properties_bitUtils_kt__nfcg4k();
    // Inline function 'kotlin.js.jsBitwiseOr' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    if ((obj | 0) === obj) {
      return numberToInt(obj);
    }
    get_bufFloat64()[0] = obj;
    return imul(get_bufInt32()[get_highIndex()], 31) + get_bufInt32()[get_lowIndex()] | 0;
  }
  var properties_initialized_bitUtils_kt_i2bo3e;
  function _init_properties_bitUtils_kt__nfcg4k() {
    if (!properties_initialized_bitUtils_kt_i2bo3e) {
      properties_initialized_bitUtils_kt_i2bo3e = true;
      buf = new ArrayBuffer(8);
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufFloat64 = new Float64Array(get_buf());
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufFloat32 = new Float32Array(get_buf());
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bufInt32 = new Int32Array(get_buf());
      // Inline function 'kotlin.run' call
      get_bufFloat64()[0] = -1.0;
      lowIndex = !(get_bufInt32()[0] === 0) ? 1 : 0;
      highIndex = 1 - get_lowIndex() | 0;
    }
  }
  function get_ZERO() {
    _init_properties_boxedLong_kt__v24qrw();
    return ZERO;
  }
  var ZERO;
  function get_ONE() {
    _init_properties_boxedLong_kt__v24qrw();
    return ONE;
  }
  var ONE;
  function get_NEG_ONE() {
    _init_properties_boxedLong_kt__v24qrw();
    return NEG_ONE;
  }
  var NEG_ONE;
  function get_MAX_VALUE() {
    _init_properties_boxedLong_kt__v24qrw();
    return MAX_VALUE;
  }
  var MAX_VALUE;
  function get_MIN_VALUE() {
    _init_properties_boxedLong_kt__v24qrw();
    return MIN_VALUE;
  }
  var MIN_VALUE;
  function get_TWO_PWR_24_() {
    _init_properties_boxedLong_kt__v24qrw();
    return TWO_PWR_24_;
  }
  var TWO_PWR_24_;
  var longArrayClass;
  function compare(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    if (equalsLong(_this__u8e3s4, other)) {
      return 0;
    }
    var thisNeg = isNegative(_this__u8e3s4);
    var otherNeg = isNegative(other);
    return thisNeg && !otherNeg ? -1 : !thisNeg && otherNeg ? 1 : isNegative(subtract(_this__u8e3s4, other)) ? -1 : 1;
  }
  function convertToInt(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.x1_1;
  }
  function toNumber(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.y1_1 * 4.294967296E9 + getLowBitsUnsigned(_this__u8e3s4);
  }
  function toStringImpl(_this__u8e3s4, radix) {
    _init_properties_boxedLong_kt__v24qrw();
    if (isZero(_this__u8e3s4)) {
      return '0';
    }
    if (isNegative(_this__u8e3s4)) {
      if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
        var radixLong = fromInt(radix);
        var div = divide(_this__u8e3s4, radixLong);
        var rem = convertToInt(subtract(multiply(div, radixLong), _this__u8e3s4));
        var tmp = toStringImpl(div, radix);
        // Inline function 'kotlin.js.asDynamic' call
        // Inline function 'kotlin.js.unsafeCast' call
        return tmp + rem.toString(radix);
      } else {
        return '-' + toStringImpl(negate(_this__u8e3s4), radix);
      }
    }
    var digitsPerTime = radix === 2 ? 31 : radix <= 10 ? 9 : radix <= 21 ? 7 : radix <= 35 ? 6 : 5;
    var radixToPower = fromNumber(Math.pow(radix, digitsPerTime));
    var rem_0 = _this__u8e3s4;
    var result = '';
    while (true) {
      var remDiv = divide(rem_0, radixToPower);
      var intval = convertToInt(subtract(rem_0, multiply(remDiv, radixToPower)));
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var digits = intval.toString(radix);
      rem_0 = remDiv;
      if (isZero(rem_0)) {
        return digits + result;
      } else {
        while (digits.length < digitsPerTime) {
          digits = '0' + digits;
        }
        result = digits + result;
      }
    }
  }
  function equalsLong(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.y1_1 === other.y1_1 && _this__u8e3s4.x1_1 === other.x1_1;
  }
  function hashCode(l) {
    _init_properties_boxedLong_kt__v24qrw();
    return l.x1_1 ^ l.y1_1;
  }
  function fromInt(value) {
    _init_properties_boxedLong_kt__v24qrw();
    return new Long(value, value < 0 ? -1 : 0);
  }
  function isNegative(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.y1_1 < 0;
  }
  function subtract(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return add(_this__u8e3s4, negate(other));
  }
  function getLowBitsUnsigned(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.x1_1 >= 0 ? _this__u8e3s4.x1_1 : 4.294967296E9 + _this__u8e3s4.x1_1;
  }
  function isZero(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return _this__u8e3s4.y1_1 === 0 && _this__u8e3s4.x1_1 === 0;
  }
  function multiply(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    if (isZero(_this__u8e3s4)) {
      return get_ZERO();
    } else if (isZero(other)) {
      return get_ZERO();
    }
    if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
      return isOdd(other) ? get_MIN_VALUE() : get_ZERO();
    } else if (equalsLong(other, get_MIN_VALUE())) {
      return isOdd(_this__u8e3s4) ? get_MIN_VALUE() : get_ZERO();
    }
    if (isNegative(_this__u8e3s4)) {
      var tmp;
      if (isNegative(other)) {
        tmp = multiply(negate(_this__u8e3s4), negate(other));
      } else {
        tmp = negate(multiply(negate(_this__u8e3s4), other));
      }
      return tmp;
    } else if (isNegative(other)) {
      return negate(multiply(_this__u8e3s4, negate(other)));
    }
    if (lessThan(_this__u8e3s4, get_TWO_PWR_24_()) && lessThan(other, get_TWO_PWR_24_())) {
      return fromNumber(toNumber(_this__u8e3s4) * toNumber(other));
    }
    var a48 = _this__u8e3s4.y1_1 >>> 16 | 0;
    var a32 = _this__u8e3s4.y1_1 & 65535;
    var a16 = _this__u8e3s4.x1_1 >>> 16 | 0;
    var a00 = _this__u8e3s4.x1_1 & 65535;
    var b48 = other.y1_1 >>> 16 | 0;
    var b32 = other.y1_1 & 65535;
    var b16 = other.x1_1 >>> 16 | 0;
    var b00 = other.x1_1 & 65535;
    var c48 = 0;
    var c32 = 0;
    var c16 = 0;
    var c00 = 0;
    c00 = c00 + imul(a00, b00) | 0;
    c16 = c16 + (c00 >>> 16 | 0) | 0;
    c00 = c00 & 65535;
    c16 = c16 + imul(a16, b00) | 0;
    c32 = c32 + (c16 >>> 16 | 0) | 0;
    c16 = c16 & 65535;
    c16 = c16 + imul(a00, b16) | 0;
    c32 = c32 + (c16 >>> 16 | 0) | 0;
    c16 = c16 & 65535;
    c32 = c32 + imul(a32, b00) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c32 = c32 + imul(a16, b16) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c32 = c32 + imul(a00, b32) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c48 = c48 + (((imul(a48, b00) + imul(a32, b16) | 0) + imul(a16, b32) | 0) + imul(a00, b48) | 0) | 0;
    c48 = c48 & 65535;
    return new Long(c16 << 16 | c00, c48 << 16 | c32);
  }
  function negate(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return add(invert(_this__u8e3s4), new Long(1, 0));
  }
  function fromNumber(value) {
    _init_properties_boxedLong_kt__v24qrw();
    if (isNaN_0(value)) {
      return get_ZERO();
    } else if (value <= -9.223372036854776E18) {
      return get_MIN_VALUE();
    } else if (value + 1 >= 9.223372036854776E18) {
      return get_MAX_VALUE();
    } else if (value < 0) {
      return negate(fromNumber(-value));
    } else {
      var twoPwr32 = 4.294967296E9;
      // Inline function 'kotlin.js.jsBitwiseOr' call
      var tmp = value % twoPwr32 | 0;
      // Inline function 'kotlin.js.jsBitwiseOr' call
      var tmp$ret$1 = value / twoPwr32 | 0;
      return new Long(tmp, tmp$ret$1);
    }
  }
  function add(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    var a48 = _this__u8e3s4.y1_1 >>> 16 | 0;
    var a32 = _this__u8e3s4.y1_1 & 65535;
    var a16 = _this__u8e3s4.x1_1 >>> 16 | 0;
    var a00 = _this__u8e3s4.x1_1 & 65535;
    var b48 = other.y1_1 >>> 16 | 0;
    var b32 = other.y1_1 & 65535;
    var b16 = other.x1_1 >>> 16 | 0;
    var b00 = other.x1_1 & 65535;
    var c48 = 0;
    var c32 = 0;
    var c16 = 0;
    var c00 = 0;
    c00 = c00 + (a00 + b00 | 0) | 0;
    c16 = c16 + (c00 >>> 16 | 0) | 0;
    c00 = c00 & 65535;
    c16 = c16 + (a16 + b16 | 0) | 0;
    c32 = c32 + (c16 >>> 16 | 0) | 0;
    c16 = c16 & 65535;
    c32 = c32 + (a32 + b32 | 0) | 0;
    c48 = c48 + (c32 >>> 16 | 0) | 0;
    c32 = c32 & 65535;
    c48 = c48 + (a48 + b48 | 0) | 0;
    c48 = c48 & 65535;
    return new Long(c16 << 16 | c00, c48 << 16 | c32);
  }
  function isOdd(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return (_this__u8e3s4.x1_1 & 1) === 1;
  }
  function lessThan(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return compare(_this__u8e3s4, other) < 0;
  }
  function invert(_this__u8e3s4) {
    _init_properties_boxedLong_kt__v24qrw();
    return new Long(~_this__u8e3s4.x1_1, ~_this__u8e3s4.y1_1);
  }
  function divide(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    if (isZero(other)) {
      throw Exception_init_$Create$_0('division by zero');
    } else if (isZero(_this__u8e3s4)) {
      return get_ZERO();
    }
    if (equalsLong(_this__u8e3s4, get_MIN_VALUE())) {
      if (equalsLong(other, get_ONE()) || equalsLong(other, get_NEG_ONE())) {
        return get_MIN_VALUE();
      } else if (equalsLong(other, get_MIN_VALUE())) {
        return get_ONE();
      } else {
        var halfThis = shiftRight(_this__u8e3s4, 1);
        var approx = shiftLeft(divide(halfThis, other), 1);
        if (equalsLong(approx, get_ZERO())) {
          return isNegative(other) ? get_ONE() : get_NEG_ONE();
        } else {
          var rem = subtract(_this__u8e3s4, multiply(other, approx));
          return add(approx, divide(rem, other));
        }
      }
    } else if (equalsLong(other, get_MIN_VALUE())) {
      return get_ZERO();
    }
    if (isNegative(_this__u8e3s4)) {
      var tmp;
      if (isNegative(other)) {
        tmp = divide(negate(_this__u8e3s4), negate(other));
      } else {
        tmp = negate(divide(negate(_this__u8e3s4), other));
      }
      return tmp;
    } else if (isNegative(other)) {
      return negate(divide(_this__u8e3s4, negate(other)));
    }
    var res = get_ZERO();
    var rem_0 = _this__u8e3s4;
    while (greaterThanOrEqual(rem_0, other)) {
      var approxDouble = toNumber(rem_0) / toNumber(other);
      var approx2 = Math.max(1.0, Math.floor(approxDouble));
      var log2 = Math.ceil(Math.log(approx2) / Math.LN2);
      var delta = log2 <= 48 ? 1.0 : Math.pow(2.0, log2 - 48);
      var approxRes = fromNumber(approx2);
      var approxRem = multiply(approxRes, other);
      while (isNegative(approxRem) || greaterThan(approxRem, rem_0)) {
        approx2 = approx2 - delta;
        approxRes = fromNumber(approx2);
        approxRem = multiply(approxRes, other);
      }
      if (isZero(approxRes)) {
        approxRes = get_ONE();
      }
      res = add(res, approxRes);
      rem_0 = subtract(rem_0, approxRem);
    }
    return res;
  }
  function shiftRight(_this__u8e3s4, numBits) {
    _init_properties_boxedLong_kt__v24qrw();
    var numBits_0 = numBits & 63;
    if (numBits_0 === 0) {
      return _this__u8e3s4;
    } else {
      if (numBits_0 < 32) {
        return new Long(_this__u8e3s4.x1_1 >>> numBits_0 | 0 | _this__u8e3s4.y1_1 << (32 - numBits_0 | 0), _this__u8e3s4.y1_1 >> numBits_0);
      } else {
        return new Long(_this__u8e3s4.y1_1 >> (numBits_0 - 32 | 0), _this__u8e3s4.y1_1 >= 0 ? 0 : -1);
      }
    }
  }
  function shiftLeft(_this__u8e3s4, numBits) {
    _init_properties_boxedLong_kt__v24qrw();
    var numBits_0 = numBits & 63;
    if (numBits_0 === 0) {
      return _this__u8e3s4;
    } else {
      if (numBits_0 < 32) {
        return new Long(_this__u8e3s4.x1_1 << numBits_0, _this__u8e3s4.y1_1 << numBits_0 | (_this__u8e3s4.x1_1 >>> (32 - numBits_0 | 0) | 0));
      } else {
        return new Long(0, _this__u8e3s4.x1_1 << (numBits_0 - 32 | 0));
      }
    }
  }
  function greaterThan(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return compare(_this__u8e3s4, other) > 0;
  }
  function greaterThanOrEqual(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return compare(_this__u8e3s4, other) >= 0;
  }
  function modulo(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return subtract(_this__u8e3s4, multiply(divide(_this__u8e3s4, other), other));
  }
  function bitwiseXor(_this__u8e3s4, other) {
    _init_properties_boxedLong_kt__v24qrw();
    return new Long(_this__u8e3s4.x1_1 ^ other.x1_1, _this__u8e3s4.y1_1 ^ other.y1_1);
  }
  function shiftRightUnsigned(_this__u8e3s4, numBits) {
    _init_properties_boxedLong_kt__v24qrw();
    var numBits_0 = numBits & 63;
    if (numBits_0 === 0) {
      return _this__u8e3s4;
    } else {
      if (numBits_0 < 32) {
        return new Long(_this__u8e3s4.x1_1 >>> numBits_0 | 0 | _this__u8e3s4.y1_1 << (32 - numBits_0 | 0), _this__u8e3s4.y1_1 >>> numBits_0 | 0);
      } else {
        var tmp;
        if (numBits_0 === 32) {
          tmp = new Long(_this__u8e3s4.y1_1, 0);
        } else {
          tmp = new Long(_this__u8e3s4.y1_1 >>> (numBits_0 - 32 | 0) | 0, 0);
        }
        return tmp;
      }
    }
  }
  function numberToLong(a) {
    _init_properties_boxedLong_kt__v24qrw();
    var tmp;
    if (a instanceof Long) {
      tmp = a;
    } else {
      tmp = fromNumber(a);
    }
    return tmp;
  }
  function isLongArray(a) {
    _init_properties_boxedLong_kt__v24qrw();
    return isJsArray(a) && a.$type$ === 'LongArray';
  }
  function longArrayClass$lambda(it) {
    _init_properties_boxedLong_kt__v24qrw();
    return !(it == null) ? isLongArray(it) : false;
  }
  var properties_initialized_boxedLong_kt_lfwt2;
  function _init_properties_boxedLong_kt__v24qrw() {
    if (!properties_initialized_boxedLong_kt_lfwt2) {
      properties_initialized_boxedLong_kt_lfwt2 = true;
      ZERO = fromInt(0);
      ONE = fromInt(1);
      NEG_ONE = fromInt(-1);
      MAX_VALUE = new Long(-1, 2147483647);
      MIN_VALUE = new Long(0, -2147483648);
      TWO_PWR_24_ = fromInt(16777216);
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp = Array;
      longArrayClass = new PrimitiveKClassImpl(tmp, 'LongArray', longArrayClass$lambda);
    }
  }
  function charSequenceGet(a, index) {
    var tmp;
    if (isString(a)) {
      tmp = charCodeAt(a, index);
    } else {
      tmp = a.b(index);
    }
    return tmp;
  }
  function isString(a) {
    return typeof a === 'string';
  }
  function charCodeAt(_this__u8e3s4, index) {
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.charCodeAt(index);
  }
  function charSequenceLength(a) {
    var tmp;
    if (isString(a)) {
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = a.length;
    } else {
      tmp = a.a();
    }
    return tmp;
  }
  function charSequenceSubSequence(a, startIndex, endIndex) {
    var tmp;
    if (isString(a)) {
      tmp = substring(a, startIndex, endIndex);
    } else {
      tmp = a.c(startIndex, endIndex);
    }
    return tmp;
  }
  function arrayToString(array) {
    return joinToString(array, ', ', '[', ']', VOID, VOID, arrayToString$lambda);
  }
  function contentEqualsInternal(_this__u8e3s4, other) {
    // Inline function 'kotlin.js.asDynamic' call
    var a = _this__u8e3s4;
    // Inline function 'kotlin.js.asDynamic' call
    var b = other;
    if (a === b)
      return true;
    if (a == null || b == null || !isArrayish(b) || a.length != b.length)
      return false;
    var inductionVariable = 0;
    var last = a.length;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!equals(a[i], b[i])) {
          return false;
        }
      }
       while (inductionVariable < last);
    return true;
  }
  function contentHashCodeInternal(_this__u8e3s4) {
    // Inline function 'kotlin.js.asDynamic' call
    var a = _this__u8e3s4;
    if (a == null)
      return 0;
    var result = 1;
    var inductionVariable = 0;
    var last = a.length;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        result = imul(result, 31) + hashCode_0(a[i]) | 0;
      }
       while (inductionVariable < last);
    return result;
  }
  function arrayToString$lambda(it) {
    return toString_1(it);
  }
  function compareTo_0(a, b) {
    var tmp;
    switch (typeof a) {
      case 'number':
        var tmp_0;
        if (typeof b === 'number') {
          tmp_0 = doubleCompareTo(a, b);
        } else {
          if (b instanceof Long) {
            tmp_0 = doubleCompareTo(a, toNumber(b));
          } else {
            tmp_0 = primitiveCompareTo(a, b);
          }
        }

        tmp = tmp_0;
        break;
      case 'string':
      case 'boolean':
      case 'bigint':
        tmp = primitiveCompareTo(a, b);
        break;
      default:
        tmp = compareToDoNotIntrinsicify(a, b);
        break;
    }
    return tmp;
  }
  function doubleCompareTo(a, b) {
    var tmp;
    if (a < b) {
      tmp = -1;
    } else if (a > b) {
      tmp = 1;
    } else if (a === b) {
      var tmp_0;
      if (a !== 0) {
        tmp_0 = 0;
      } else {
        // Inline function 'kotlin.js.asDynamic' call
        var ia = 1 / a;
        var tmp_1;
        // Inline function 'kotlin.js.asDynamic' call
        if (ia === 1 / b) {
          tmp_1 = 0;
        } else {
          if (ia < 0) {
            tmp_1 = -1;
          } else {
            tmp_1 = 1;
          }
        }
        tmp_0 = tmp_1;
      }
      tmp = tmp_0;
    } else if (a !== a) {
      tmp = b !== b ? 0 : 1;
    } else {
      tmp = -1;
    }
    return tmp;
  }
  function primitiveCompareTo(a, b) {
    return a < b ? -1 : a > b ? 1 : 0;
  }
  function compareToDoNotIntrinsicify(a, b) {
    return a.g1(b);
  }
  function identityHashCode(obj) {
    return getObjectHashCode(obj);
  }
  function objectCreate(proto) {
    proto = proto === VOID ? null : proto;
    return Object.create(proto);
  }
  function defineProp(obj, name, getter, setter, enumerable) {
    return Object.defineProperty(obj, name, {configurable: true, get: getter, set: setter, enumerable: enumerable});
  }
  function getObjectHashCode(obj) {
    // Inline function 'kotlin.js.jsIn' call
    if (!('kotlinHashCodeValue$' in obj)) {
      var hash = calculateRandomHash();
      var descriptor = new Object();
      descriptor.value = hash;
      descriptor.enumerable = false;
      Object.defineProperty(obj, 'kotlinHashCodeValue$', descriptor);
    }
    // Inline function 'kotlin.js.unsafeCast' call
    return obj['kotlinHashCodeValue$'];
  }
  function calculateRandomHash() {
    // Inline function 'kotlin.js.jsBitwiseOr' call
    return Math.random() * 4.294967296E9 | 0;
  }
  function toString_1(o) {
    var tmp;
    if (o == null) {
      tmp = 'null';
    } else if (isArrayish(o)) {
      tmp = '[...]';
    } else if (!(typeof o.toString === 'function')) {
      tmp = anyToString(o);
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = o.toString();
    }
    return tmp;
  }
  function anyToString(o) {
    return Object.prototype.toString.call(o);
  }
  function equals(obj1, obj2) {
    if (obj1 == null) {
      return obj2 == null;
    }
    if (obj2 == null) {
      return false;
    }
    if (typeof obj1 === 'object' && typeof obj1.equals === 'function') {
      return obj1.equals(obj2);
    }
    if (obj1 !== obj1) {
      return obj2 !== obj2;
    }
    if (typeof obj1 === 'number' && typeof obj2 === 'number') {
      var tmp;
      if (obj1 === obj2) {
        var tmp_0;
        if (obj1 !== 0) {
          tmp_0 = true;
        } else {
          // Inline function 'kotlin.js.asDynamic' call
          var tmp_1 = 1 / obj1;
          // Inline function 'kotlin.js.asDynamic' call
          tmp_0 = tmp_1 === 1 / obj2;
        }
        tmp = tmp_0;
      } else {
        tmp = false;
      }
      return tmp;
    }
    if (isCallableReference(obj1) && isCallableReference(obj2)) {
      if (obj1 === obj2)
        return true;
      if (obj1.$id != obj2.$id)
        return false;
      if (obj1.$flags != obj2.$flags)
        return false;
      if (obj1.$arity != obj2.$arity)
        return false;
      if (obj1.$bound == null && obj2.$bound == null)
        return true;
      if (obj1.$bound === obj2.$bound)
        return true;
      if (!isJsArray(obj1.$bound) || !isJsArray(obj2.$bound))
        return false;
      // Inline function 'kotlin.js.unsafeCast' call
      var bound1 = obj1.$bound;
      // Inline function 'kotlin.js.unsafeCast' call
      var bound2 = obj2.$bound;
      return contentEqualsInternal(bound1, bound2);
    }
    return obj1 === obj2;
  }
  function hashCode_0(obj) {
    if (obj == null)
      return 0;
    var typeOf = typeof obj;
    var tmp;
    switch (typeOf) {
      case 'object':
        tmp = 'function' === typeof obj.hashCode ? obj.hashCode() : getObjectHashCode(obj);
        break;
      case 'function':
        tmp = isCallableReference(obj) ? getCallableReferenceHashCode(obj) : getObjectHashCode(obj);
        break;
      case 'number':
        tmp = getNumberHashCode(obj);
        break;
      case 'boolean':
        // Inline function 'kotlin.js.unsafeCast' call

        tmp = getBooleanHashCode(obj);
        break;
      case 'string':
        tmp = getStringHashCode(String(obj));
        break;
      case 'bigint':
        // Inline function 'kotlin.js.unsafeCast' call

        tmp = getBigIntHashCode(obj);
        break;
      case 'symbol':
        tmp = getSymbolHashCode(obj);
        break;
      default:
        tmp = function () {
          throw new Error('Unexpected typeof `' + typeOf + '`');
        }();
        break;
    }
    return tmp;
  }
  function getCallableReferenceHashCode(obj) {
    // Inline function 'kotlin.js.unsafeCast' call
    var hash = obj.$flags;
    hash = imul(31, hash) + hashCode_0(obj.$id) | 0;
    var tmp = imul(31, hash);
    var tmp0_elvis_lhs = obj.$arity;
    // Inline function 'kotlin.js.unsafeCast' call
    hash = tmp + (tmp0_elvis_lhs == null ? -1 : tmp0_elvis_lhs) | 0;
    var bound = obj.$bound;
    if (bound != null && isJsArray(bound)) {
      // Inline function 'kotlin.js.unsafeCast' call
      var boundArray = bound;
      hash = imul(31, hash) + contentHashCodeInternal(boundArray) | 0;
    }
    return hash;
  }
  function getBooleanHashCode(value) {
    return value ? 1231 : 1237;
  }
  function getStringHashCode(str) {
    var hash = 0;
    var length = str.length;
    var inductionVariable = 0;
    var last = length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.js.asDynamic' call
        var code = str.charCodeAt(i);
        hash = imul(hash, 31) + code | 0;
      }
       while (!(i === last));
    return hash;
  }
  function getBigIntHashCode(value) {
    var shiftNumber = BigInt(32);
    var mask = BigInt(4.294967295E9);
    var bigNumber = abs(value);
    var hashCode = 0;
    var tmp;
    // Inline function 'kotlin.js.internal.isNegative' call
    if (value < 0) {
      tmp = -1;
    } else {
      tmp = 1;
    }
    var signum = tmp;
    $l$loop: while (true) {
      // Inline function 'kotlin.js.internal.isZero' call
      if (!!(bigNumber == 0)) {
        break $l$loop;
      }
      // Inline function 'kotlin.js.internal.and' call
      // Inline function 'kotlin.js.jsBitwiseAnd' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.internal.toNumber' call
      var self_0 = bigNumber & mask;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var chunk = Number(self_0);
      hashCode = imul(31, hashCode) + chunk | 0;
      // Inline function 'kotlin.js.internal.shr' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      bigNumber = bigNumber >> shiftNumber;
    }
    return imul(hashCode, signum);
  }
  function getSymbolHashCode(value) {
    var hashCodeMap = symbolIsSharable(value) ? getSymbolMap() : getSymbolWeakMap();
    var cachedHashCode = hashCodeMap.get(value);
    if (cachedHashCode !== VOID)
      return cachedHashCode;
    var hash = calculateRandomHash();
    hashCodeMap.set(value, hash);
    return hash;
  }
  function symbolIsSharable(symbol) {
    return Symbol.keyFor(symbol) != VOID;
  }
  function getSymbolMap() {
    if (symbolMap === VOID) {
      symbolMap = new Map();
    }
    return symbolMap;
  }
  function getSymbolWeakMap() {
    if (symbolWeakMap === VOID) {
      symbolWeakMap = new WeakMap();
    }
    return symbolWeakMap;
  }
  var symbolMap;
  var symbolWeakMap;
  function boxIntrinsic(x) {
    // Inline function 'kotlin.error' call
    var message = 'Should be lowered';
    throw IllegalStateException_init_$Create$_0(toString_1(message));
  }
  function unboxIntrinsic(x) {
    // Inline function 'kotlin.error' call
    var message = 'Should be lowered';
    throw IllegalStateException_init_$Create$_0(toString_1(message));
  }
  function captureStack(instance, constructorFunction) {
    if (Error.captureStackTrace != null) {
      Error.captureStackTrace(instance, constructorFunction);
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      instance.stack = (new Error()).stack;
    }
  }
  function protoOf(constructor) {
    return constructor.prototype;
  }
  function defineMessage(message, cause) {
    var tmp;
    if (isUndefined(message)) {
      var tmp_0;
      if (isUndefined(cause)) {
        tmp_0 = message;
      } else {
        var tmp1_elvis_lhs = cause == null ? null : cause.toString();
        tmp_0 = tmp1_elvis_lhs == null ? VOID : tmp1_elvis_lhs;
      }
      tmp = tmp_0;
    } else {
      tmp = message == null ? VOID : message;
    }
    return tmp;
  }
  function isUndefined(value) {
    return value === VOID;
  }
  function extendThrowable(this_, message, cause) {
    defineFieldOnInstance(this_, 'message', defineMessage(message, cause));
    defineFieldOnInstance(this_, 'cause', cause);
    defineFieldOnInstance(this_, 'name', Object.getPrototypeOf(this_).constructor.name);
  }
  function defineFieldOnInstance(this_, name, value) {
    Object.defineProperty(this_, name, {configurable: true, writable: true, value: value});
  }
  function noWhenBranchMatchedException() {
    throw NoWhenBranchMatchedException_init_$Create$();
  }
  function THROW_NPE() {
    throw NullPointerException_init_$Create$();
  }
  function THROW_CCE() {
    throw ClassCastException_init_$Create$();
  }
  function THROW_IAE(msg) {
    throw IllegalArgumentException_init_$Create$_0(msg);
  }
  function ensureNotNull(v) {
    var tmp;
    if (v == null) {
      THROW_NPE();
    } else {
      tmp = v;
    }
    return tmp;
  }
  function jsGenerateInterfaceSymbol() {
    return generateInterfaceSymbolById();
  }
  function createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity) {
    var undef = VOID;
    return {kind: kind, simpleName: name, associatedObjectKey: associatedObjectKey, associatedObjects: associatedObjects, suspendArity: suspendArity, $kClass$: undef, defaultConstructor: defaultConstructor};
  }
  function initMetadataForClass(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'class';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    if (!(parent == null)) {
      ctor.prototype = Object.create(parent.prototype);
      ctor.prototype.constructor = ctor;
    }
    var metadata = createMetadata(kind, name, defaultConstructor, associatedObjectKey, associatedObjects, suspendArity);
    ctor.$metadata$ = metadata;
    var prototype = ctor.prototype;
    if (!(interfaces == null)) {
      var inductionVariable = 0;
      var last = interfaces.length;
      while (inductionVariable < last) {
        var i = interfaces[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        Object.assign(prototype, i.prototype);
        prototype[i.Symbol] = true;
      }
    }
    if (kind === 'interface') {
      ctor.Symbol = generateInterfaceSymbolById();
    }
  }
  function generateInterfaceSymbolById() {
    return '#__interface_' + generateInterfaceId();
  }
  function generateInterfaceId() {
    if (globalInterfaceId === VOID) {
      globalInterfaceId = 0;
    }
    // Inline function 'kotlin.js.unsafeCast' call
    globalInterfaceId = globalInterfaceId + 1 | 0;
    return globalInterfaceId;
  }
  var globalInterfaceId;
  function initMetadataForObject(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'object';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataForInterface(ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects) {
    var kind = 'interface';
    initMetadataFor(kind, ctor, name, defaultConstructor, parent, interfaces, suspendArity, associatedObjectKey, associatedObjects);
  }
  function initMetadataForLambda(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'Lambda', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForCoroutine(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'Coroutine', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForFunctionReference(ctor, parent, interfaces, suspendArity) {
    initMetadataForClass(ctor, 'FunctionReference', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function initMetadataForCompanion(ctor, parent, interfaces, suspendArity) {
    initMetadataForObject(ctor, 'Companion', VOID, parent, interfaces, suspendArity, VOID, VOID);
  }
  function toByte(a) {
    // Inline function 'kotlin.js.unsafeCast' call
    return a << 24 >> 24;
  }
  function numberToInt(a) {
    var tmp;
    if (a instanceof Long) {
      tmp = convertToInt(a);
    } else {
      tmp = doubleToInt(a);
    }
    return tmp;
  }
  function doubleToInt(a) {
    var tmp;
    if (a > 2147483647) {
      tmp = 2147483647;
    } else if (a < -2147483648) {
      tmp = -2147483648;
    } else {
      // Inline function 'kotlin.js.jsBitwiseOr' call
      tmp = a | 0;
    }
    return tmp;
  }
  function numberToDouble(a) {
    // Inline function 'kotlin.js.unsafeCast' call
    return Number(a);
  }
  function toShort(a) {
    // Inline function 'kotlin.js.unsafeCast' call
    return a << 16 >> 16;
  }
  function DoubleCompanionObject() {
    this.MIN_VALUE = 4.9E-324;
    this.MAX_VALUE = 1.7976931348623157E308;
    this.POSITIVE_INFINITY = Infinity;
    this.NEGATIVE_INFINITY = -Infinity;
    this.NaN = NaN;
    this.SIZE_BYTES = 8;
    this.SIZE_BITS = 64;
  }
  protoOf(DoubleCompanionObject).b2 = function () {
    return this.MIN_VALUE;
  };
  protoOf(DoubleCompanionObject).c2 = function () {
    return this.MAX_VALUE;
  };
  protoOf(DoubleCompanionObject).d2 = function () {
    return this.POSITIVE_INFINITY;
  };
  protoOf(DoubleCompanionObject).e2 = function () {
    return this.NEGATIVE_INFINITY;
  };
  protoOf(DoubleCompanionObject).f2 = function () {
    return this.NaN;
  };
  protoOf(DoubleCompanionObject).g2 = function () {
    return this.SIZE_BYTES;
  };
  protoOf(DoubleCompanionObject).h2 = function () {
    return this.SIZE_BITS;
  };
  var DoubleCompanionObject_instance;
  function DoubleCompanionObject_getInstance() {
    return DoubleCompanionObject_instance;
  }
  function numberRangeToNumber(start, endInclusive) {
    return new IntRange(start, endInclusive);
  }
  function get_propertyRefClassMetadataCache() {
    _init_properties_reflectRuntime_kt__5r4uu3();
    return propertyRefClassMetadataCache;
  }
  var propertyRefClassMetadataCache;
  function metadataObject() {
    _init_properties_reflectRuntime_kt__5r4uu3();
    return createMetadata('class', VOID, VOID, VOID, VOID, VOID);
  }
  function getPropertyCallableRef(name, paramCount, superType, getter, setter, linkageError) {
    _init_properties_reflectRuntime_kt__5r4uu3();
    getter.get = getter;
    getter.set = setter;
    getter.callableName = name;
    // Inline function 'kotlin.js.unsafeCast' call
    return getPropertyRefClass(getter, getKPropMetadata(paramCount, setter), superType);
  }
  function getPropertyRefClass(obj, metadata, superType) {
    _init_properties_reflectRuntime_kt__5r4uu3();
    obj.$metadata$ = metadata;
    obj.constructor = obj;
    var symbol = superType.Symbol;
    if (symbol != null) {
      // Inline function 'kotlin.js.asDynamic' call
      obj[symbol] = true;
    }
    Object.assign(obj, superType.prototype);
    return obj;
  }
  function getKPropMetadata(paramCount, setter) {
    _init_properties_reflectRuntime_kt__5r4uu3();
    return get_propertyRefClassMetadataCache()[paramCount][setter == null ? 0 : 1];
  }
  function constructCallableReference(callable, arity, flags, signatureId, name, bounds) {
    _init_properties_reflectRuntime_kt__5r4uu3();
    callable.callableName = name;
    callable.$flags = flags;
    callable.$arity = arity;
    callable.$id = signatureId;
    callable.$bound = bounds;
    return callable;
  }
  var properties_initialized_reflectRuntime_kt_inkhwd;
  function _init_properties_reflectRuntime_kt__5r4uu3() {
    if (!properties_initialized_reflectRuntime_kt_inkhwd) {
      properties_initialized_reflectRuntime_kt_inkhwd = true;
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp = [metadataObject(), metadataObject()];
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp_0 = [metadataObject(), metadataObject()];
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      propertyRefClassMetadataCache = [tmp, tmp_0, [metadataObject(), metadataObject()]];
    }
  }
  function isArrayish(o) {
    return isJsArray(o) || isView(o);
  }
  function isJsArray(obj) {
    // Inline function 'kotlin.js.unsafeCast' call
    return Array.isArray(obj);
  }
  function isCallableReference(value) {
    return typeof value === 'function' && value.$flags != null && value.$arity != null;
  }
  function isInterface(obj, iface) {
    return obj[iface.Symbol] === true;
  }
  function isArray(obj) {
    var tmp;
    if (isJsArray(obj)) {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = !obj.$type$;
    } else {
      tmp = false;
    }
    return tmp;
  }
  function isNumber(a) {
    var tmp;
    if (typeof a === 'number') {
      tmp = true;
    } else {
      tmp = a instanceof Long;
    }
    return tmp;
  }
  function isCharSequence(value) {
    return typeof value === 'string' || isInterface(value, CharSequence);
  }
  function get_VOID() {
    _init_properties_void_kt__3zg9as();
    return VOID;
  }
  var VOID;
  var properties_initialized_void_kt_e4ret2;
  function _init_properties_void_kt__3zg9as() {
    if (!properties_initialized_void_kt_e4ret2) {
      properties_initialized_void_kt_e4ret2 = true;
      VOID = void 0;
    }
  }
  function copyOf(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    if (!(newSize >= 0)) {
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    var size = _this__u8e3s4.length;
    var tmp;
    if (newSize < 16 || size < 16) {
      tmp = fillFrom(_this__u8e3s4, new Int32Array(newSize));
    } else if (newSize > size) {
      // Inline function 'kotlin.also' call
      var this_0 = new Int32Array(newSize);
      // Inline function 'kotlin.js.asDynamic' call
      this_0.set(_this__u8e3s4);
      tmp = this_0;
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.slice(0, newSize);
    }
    return tmp;
  }
  function copyOf_0(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    if (!(newSize >= 0)) {
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return arrayCopyResize(_this__u8e3s4, newSize, null);
  }
  function asList(_this__u8e3s4) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return new ArrayList(_this__u8e3s4);
  }
  function copyOf_1(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    if (!(newSize >= 0)) {
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    var size = _this__u8e3s4.length;
    var tmp;
    if (newSize < 16 || size < 16) {
      tmp = fillFrom(_this__u8e3s4, new Float32Array(newSize));
    } else if (newSize > size) {
      // Inline function 'kotlin.also' call
      var this_0 = new Float32Array(newSize);
      // Inline function 'kotlin.js.asDynamic' call
      this_0.set(_this__u8e3s4);
      tmp = this_0;
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.slice(0, newSize);
    }
    return tmp;
  }
  function fill(_this__u8e3s4, element, fromIndex, toIndex) {
    fromIndex = fromIndex === VOID ? 0 : fromIndex;
    toIndex = toIndex === VOID ? _this__u8e3s4.length : toIndex;
    Companion_instance_5.j2(fromIndex, toIndex, _this__u8e3s4.length);
    // Inline function 'kotlin.js.nativeFill' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4.fill(element, fromIndex, toIndex);
  }
  function copyOf_2(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    if (!(newSize >= 0)) {
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    var size = _this__u8e3s4.length;
    var tmp;
    if (newSize < 16 || size < 16) {
      tmp = fillFrom(_this__u8e3s4, new Int8Array(newSize));
    } else if (newSize > size) {
      // Inline function 'kotlin.also' call
      var this_0 = new Int8Array(newSize);
      // Inline function 'kotlin.js.asDynamic' call
      this_0.set(_this__u8e3s4);
      tmp = this_0;
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.slice(0, newSize);
    }
    return tmp;
  }
  function copyOf_3(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.require' call
    if (!(newSize >= 0)) {
      var message = 'Invalid new array size: ' + newSize + '.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    var size = _this__u8e3s4.length;
    var tmp;
    if (newSize < 16 || size < 16) {
      tmp = fillFrom(_this__u8e3s4, new Int16Array(newSize));
    } else if (newSize > size) {
      // Inline function 'kotlin.also' call
      var this_0 = new Int16Array(newSize);
      // Inline function 'kotlin.js.asDynamic' call
      this_0.set(_this__u8e3s4);
      tmp = this_0;
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.slice(0, newSize);
    }
    return tmp;
  }
  function fill_0(_this__u8e3s4, element, fromIndex, toIndex) {
    fromIndex = fromIndex === VOID ? 0 : fromIndex;
    toIndex = toIndex === VOID ? _this__u8e3s4.length : toIndex;
    Companion_instance_5.j2(fromIndex, toIndex, _this__u8e3s4.length);
    // Inline function 'kotlin.js.nativeFill' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4.fill(element, fromIndex, toIndex);
  }
  function sort(_this__u8e3s4) {
    // Inline function 'kotlin.js.nativeSort' call
    var comparison = undefined;
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4.sort(comparison);
  }
  function contentEquals(_this__u8e3s4, other) {
    return contentEqualsInternal(_this__u8e3s4, other);
  }
  function contentHashCode(_this__u8e3s4) {
    return contentHashCodeInternal(_this__u8e3s4);
  }
  function contentToString(_this__u8e3s4) {
    var tmp1_elvis_lhs = _this__u8e3s4 == null ? null : joinToString(_this__u8e3s4, ', ', '[', ']');
    return tmp1_elvis_lhs == null ? 'null' : tmp1_elvis_lhs;
  }
  function digitToIntImpl(_this__u8e3s4) {
    // Inline function 'kotlin.code' call
    var ch = Char__toInt_impl_vasixd(_this__u8e3s4);
    var index = binarySearchRange(Digit_getInstance().k2_1, ch);
    var diff = ch - Digit_getInstance().k2_1[index] | 0;
    return diff < 10 ? diff : -1;
  }
  function binarySearchRange(array, needle) {
    var bottom = 0;
    var top = array.length - 1 | 0;
    var middle = -1;
    var value = 0;
    while (bottom <= top) {
      middle = (bottom + top | 0) / 2 | 0;
      value = array[middle];
      if (needle > value)
        bottom = middle + 1 | 0;
      else if (needle === value)
        return middle;
      else
        top = middle - 1 | 0;
    }
    return middle - (needle < value ? 1 : 0) | 0;
  }
  function Digit() {
    Digit_instance = this;
    var tmp = this;
    // Inline function 'kotlin.intArrayOf' call
    tmp.k2_1 = new Int32Array([48, 1632, 1776, 1984, 2406, 2534, 2662, 2790, 2918, 3046, 3174, 3302, 3430, 3558, 3664, 3792, 3872, 4160, 4240, 6112, 6160, 6470, 6608, 6784, 6800, 6992, 7088, 7232, 7248, 42528, 43216, 43264, 43472, 43504, 43600, 44016, 65296]);
  }
  var Digit_instance;
  function Digit_getInstance() {
    if (Digit_instance == null)
      new Digit();
    return Digit_instance;
  }
  function isWhitespaceImpl(_this__u8e3s4) {
    // Inline function 'kotlin.code' call
    var ch = Char__toInt_impl_vasixd(_this__u8e3s4);
    return (9 <= ch ? ch <= 13 : false) || (28 <= ch ? ch <= 32 : false) || ch === 160 || (ch > 4096 && (ch === 5760 || (8192 <= ch ? ch <= 8202 : false) || ch === 8232 || ch === 8233 || ch === 8239 || ch === 8287 || ch === 12288));
  }
  function Comparator() {
  }
  function isNaN_0(_this__u8e3s4) {
    return !(_this__u8e3s4 === _this__u8e3s4);
  }
  function takeHighestOneBit(_this__u8e3s4) {
    var tmp;
    if (_this__u8e3s4 === 0) {
      tmp = 0;
    } else {
      // Inline function 'kotlin.countLeadingZeroBits' call
      tmp = 1 << (31 - clz32(_this__u8e3s4) | 0);
    }
    return tmp;
  }
  function toRawBits(_this__u8e3s4) {
    return floatToRawBits(_this__u8e3s4);
  }
  function isInfinite(_this__u8e3s4) {
    return _this__u8e3s4 === Infinity || _this__u8e3s4 === -Infinity;
  }
  function isFinite(_this__u8e3s4) {
    return !isInfinite(_this__u8e3s4) && !isNaN_0(_this__u8e3s4);
  }
  function toRawBits_0(_this__u8e3s4) {
    return doubleToRawBits(_this__u8e3s4);
  }
  function Unit() {
  }
  protoOf(Unit).toString = function () {
    return 'kotlin.Unit';
  };
  var Unit_instance;
  function Unit_getInstance() {
    return Unit_instance;
  }
  function copyToArray(collection) {
    var tmp;
    // Inline function 'kotlin.js.asDynamic' call
    if (collection.toArray !== undefined) {
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      tmp = collection.toArray();
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = collectionToArray(collection);
    }
    return tmp;
  }
  function checkIndexOverflow(index) {
    if (index < 0) {
      throwIndexOverflow();
    }
    return index;
  }
  function arrayCopy(source, destination, destinationOffset, startIndex, endIndex) {
    Companion_instance_5.j2(startIndex, endIndex, source.length);
    var rangeSize = endIndex - startIndex | 0;
    Companion_instance_5.j2(destinationOffset, destinationOffset + rangeSize | 0, destination.length);
    if (isView(destination) && isView(source)) {
      // Inline function 'kotlin.js.asDynamic' call
      var subrange = source.subarray(startIndex, endIndex);
      // Inline function 'kotlin.js.asDynamic' call
      destination.set(subrange, destinationOffset);
    } else {
      if (!(source === destination) || destinationOffset <= startIndex) {
        var inductionVariable = 0;
        if (inductionVariable < rangeSize)
          do {
            var index = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            destination[destinationOffset + index | 0] = source[startIndex + index | 0];
          }
           while (inductionVariable < rangeSize);
      } else {
        var inductionVariable_0 = rangeSize - 1 | 0;
        if (0 <= inductionVariable_0)
          do {
            var index_0 = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + -1 | 0;
            destination[destinationOffset + index_0 | 0] = source[startIndex + index_0 | 0];
          }
           while (0 <= inductionVariable_0);
      }
    }
  }
  function terminateCollectionToArray(collectionSize, array) {
    return array;
  }
  function collectionToArray(collection) {
    return collectionToArrayCommonImpl(collection);
  }
  function arrayOfNulls(reference, size) {
    // Inline function 'kotlin.arrayOfNulls' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return Array(size);
  }
  function listOf(element) {
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = [element];
    return new ArrayList(tmp$ret$0);
  }
  function setOf(element) {
    return hashSetOf([element]);
  }
  function mapCapacity(expectedSize) {
    return expectedSize;
  }
  function checkCountOverflow(count) {
    if (count < 0) {
      throwCountOverflow();
    }
    return count;
  }
  function AbstractMutableCollection() {
    AbstractCollection.call(this);
  }
  protoOf(AbstractMutableCollection).l2 = function (element) {
    this.m2();
    var iterator = this.f();
    while (iterator.g()) {
      if (equals(iterator.h(), element)) {
        iterator.n2();
        return true;
      }
    }
    return false;
  };
  protoOf(AbstractMutableCollection).m = function (elements) {
    this.m2();
    var modified = false;
    var _iterator__ex2g4s = elements.f();
    while (_iterator__ex2g4s.g()) {
      var element = _iterator__ex2g4s.h();
      if (this.e(element))
        modified = true;
    }
    return modified;
  };
  protoOf(AbstractMutableCollection).o2 = function () {
    this.m2();
    var iterator = this.f();
    while (iterator.g()) {
      iterator.h();
      iterator.n2();
    }
  };
  protoOf(AbstractMutableCollection).toJSON = function () {
    return this.toArray();
  };
  protoOf(AbstractMutableCollection).m2 = function () {
  };
  function IteratorImpl($outer) {
    this.r2_1 = $outer;
    this.p2_1 = 0;
    this.q2_1 = -1;
  }
  protoOf(IteratorImpl).g = function () {
    return this.p2_1 < this.r2_1.i();
  };
  protoOf(IteratorImpl).h = function () {
    if (!this.g())
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.p2_1;
    this.p2_1 = _unary__edvuaz + 1 | 0;
    tmp.q2_1 = _unary__edvuaz;
    return this.r2_1.n(this.q2_1);
  };
  protoOf(IteratorImpl).n2 = function () {
    // Inline function 'kotlin.check' call
    if (!!(this.q2_1 === -1)) {
      var message = 'Call next() or previous() before removing element from the iterator.';
      throw IllegalStateException_init_$Create$_0(toString_1(message));
    }
    this.r2_1.t2(this.q2_1);
    this.p2_1 = this.q2_1;
    this.q2_1 = -1;
  };
  function ListIteratorImpl($outer, index) {
    this.x2_1 = $outer;
    IteratorImpl.call(this, $outer);
    Companion_instance_5.y2(index, this.x2_1.i());
    this.p2_1 = index;
  }
  function AbstractMutableList() {
    AbstractMutableCollection.call(this);
    this.s2_1 = 0;
  }
  protoOf(AbstractMutableList).e = function (element) {
    this.m2();
    this.z2(this.i(), element);
    return true;
  };
  protoOf(AbstractMutableList).f = function () {
    return new IteratorImpl(this);
  };
  protoOf(AbstractMutableList).h1 = function (element) {
    return this.j1(element) >= 0;
  };
  protoOf(AbstractMutableList).j1 = function (element) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.indexOfFirst' call
      var index = 0;
      var _iterator__ex2g4s = this.f();
      while (_iterator__ex2g4s.g()) {
        var item = _iterator__ex2g4s.h();
        if (equals(item, element)) {
          tmp$ret$0 = index;
          break $l$block;
        }
        index = index + 1 | 0;
      }
      tmp$ret$0 = -1;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractMutableList).o = function (index) {
    return new ListIteratorImpl(this, index);
  };
  protoOf(AbstractMutableList).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtList) : false))
      return false;
    return Companion_instance_5.a3(this, other);
  };
  protoOf(AbstractMutableList).hashCode = function () {
    return Companion_instance_5.b3(this);
  };
  function AbstractMutableMap() {
    AbstractMap.call(this);
    this.e3_1 = null;
    this.f3_1 = null;
  }
  protoOf(AbstractMutableMap).g3 = function () {
    return new HashMapValuesDefault(this);
  };
  protoOf(AbstractMutableMap).h3 = function () {
    var tmp0_elvis_lhs = this.f3_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = this.g3();
      this.f3_1 = this_0;
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(AbstractMutableMap).m2 = function () {
  };
  function AbstractMutableSet() {
    AbstractMutableCollection.call(this);
  }
  protoOf(AbstractMutableSet).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtSet) : false))
      return false;
    return Companion_instance_7.m3(this, other);
  };
  protoOf(AbstractMutableSet).hashCode = function () {
    return Companion_instance_7.n3(this);
  };
  function arrayOfUninitializedElements(capacity) {
    // Inline function 'kotlin.require' call
    if (!(capacity >= 0)) {
      var message = 'capacity must be non-negative.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    // Inline function 'kotlin.arrayOfNulls' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return Array(capacity);
  }
  function resetRange(_this__u8e3s4, fromIndex, toIndex) {
    // Inline function 'kotlin.js.nativeFill' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4.fill(null, fromIndex, toIndex);
  }
  function copyOfUninitializedElements(_this__u8e3s4, newSize) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    return copyOf_0(_this__u8e3s4, newSize);
  }
  function resetAt(_this__u8e3s4, index) {
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    _this__u8e3s4[index] = null;
  }
  function Companion_2() {
    Companion_instance_2 = this;
    var tmp = this;
    // Inline function 'kotlin.also' call
    var this_0 = ArrayList_init_$Create$_0(0);
    this_0.l_1 = true;
    tmp.o3_1 = this_0;
  }
  var Companion_instance_2;
  function Companion_getInstance_2() {
    if (Companion_instance_2 == null)
      new Companion_2();
    return Companion_instance_2;
  }
  function ArrayList_init_$Init$($this) {
    // Inline function 'kotlin.emptyArray' call
    var tmp$ret$0 = [];
    ArrayList.call($this, tmp$ret$0);
    return $this;
  }
  function ArrayList_init_$Create$() {
    return ArrayList_init_$Init$(objectCreate(protoOf(ArrayList)));
  }
  function ArrayList_init_$Init$_0(initialCapacity, $this) {
    // Inline function 'kotlin.emptyArray' call
    var tmp$ret$0 = [];
    ArrayList.call($this, tmp$ret$0);
    // Inline function 'kotlin.require' call
    if (!(initialCapacity >= 0)) {
      var message = 'Negative initial capacity: ' + initialCapacity;
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return $this;
  }
  function ArrayList_init_$Create$_0(initialCapacity) {
    return ArrayList_init_$Init$_0(initialCapacity, objectCreate(protoOf(ArrayList)));
  }
  function ArrayList_init_$Init$_1(elements, $this) {
    // Inline function 'kotlin.collections.toTypedArray' call
    var tmp$ret$0 = copyToArray(elements);
    ArrayList.call($this, tmp$ret$0);
    return $this;
  }
  function ArrayList_init_$Create$_1(elements) {
    return ArrayList_init_$Init$_1(elements, objectCreate(protoOf(ArrayList)));
  }
  function increaseLength($this, amount) {
    var previous = $this.i();
    // Inline function 'kotlin.js.asDynamic' call
    $this.k_1.length = $this.i() + amount | 0;
    return previous;
  }
  function rangeCheck($this, index) {
    // Inline function 'kotlin.apply' call
    Companion_instance_5.p3(index, $this.i());
    return index;
  }
  function insertionRangeCheck($this, index) {
    // Inline function 'kotlin.apply' call
    Companion_instance_5.y2(index, $this.i());
    return index;
  }
  function ArrayList(array) {
    Companion_getInstance_2();
    AbstractMutableList.call(this);
    this.k_1 = array;
    this.l_1 = false;
  }
  protoOf(ArrayList).i = function () {
    return this.k_1.length;
  };
  protoOf(ArrayList).n = function (index) {
    return this.k_1[rangeCheck(this, index)];
  };
  protoOf(ArrayList).q3 = function (index, element) {
    this.m2();
    rangeCheck(this, index);
    // Inline function 'kotlin.apply' call
    var this_0 = this.k_1[index];
    this.k_1[index] = element;
    return this_0;
  };
  protoOf(ArrayList).e = function (element) {
    this.m2();
    // Inline function 'kotlin.js.asDynamic' call
    this.k_1.push(element);
    this.s2_1 = this.s2_1 + 1 | 0;
    return true;
  };
  protoOf(ArrayList).z2 = function (index, element) {
    this.m2();
    // Inline function 'kotlin.js.asDynamic' call
    this.k_1.splice(insertionRangeCheck(this, index), 0, element);
    this.s2_1 = this.s2_1 + 1 | 0;
  };
  protoOf(ArrayList).m = function (elements) {
    this.m2();
    if (elements.p())
      return false;
    var offset = increaseLength(this, elements.i());
    // Inline function 'kotlin.collections.forEachIndexed' call
    var index = 0;
    var _iterator__ex2g4s = elements.f();
    while (_iterator__ex2g4s.g()) {
      var item = _iterator__ex2g4s.h();
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      var index_0 = checkIndexOverflow(_unary__edvuaz);
      this.k_1[offset + index_0 | 0] = item;
    }
    this.s2_1 = this.s2_1 + 1 | 0;
    return true;
  };
  protoOf(ArrayList).t2 = function (index) {
    this.m2();
    rangeCheck(this, index);
    this.s2_1 = this.s2_1 + 1 | 0;
    var tmp;
    if (index === get_lastIndex_0(this)) {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = this.k_1.pop();
    } else {
      // Inline function 'kotlin.js.asDynamic' call
      tmp = this.k_1.splice(index, 1)[0];
    }
    return tmp;
  };
  protoOf(ArrayList).o2 = function () {
    this.m2();
    var tmp = this;
    // Inline function 'kotlin.emptyArray' call
    tmp.k_1 = [];
    this.s2_1 = this.s2_1 + 1 | 0;
  };
  protoOf(ArrayList).j1 = function (element) {
    return indexOf(this.k_1, element);
  };
  protoOf(ArrayList).toString = function () {
    return arrayToString(this.k_1);
  };
  protoOf(ArrayList).r3 = function () {
    return [].slice.call(this.k_1);
  };
  protoOf(ArrayList).toArray = function () {
    return this.r3();
  };
  protoOf(ArrayList).m2 = function () {
    if (this.l_1)
      throw UnsupportedOperationException_init_$Create$();
  };
  function HashMap_init_$Init$(internalMap, $this) {
    AbstractMutableMap.call($this);
    HashMap.call($this);
    $this.w3_1 = internalMap;
    return $this;
  }
  function HashMap_init_$Init$_0($this) {
    HashMap_init_$Init$(InternalHashMap_init_$Create$(), $this);
    return $this;
  }
  function HashMap_init_$Create$() {
    return HashMap_init_$Init$_0(objectCreate(protoOf(HashMap)));
  }
  protoOf(HashMap).o2 = function () {
    this.w3_1.o2();
  };
  protoOf(HashMap).m1 = function (key) {
    return this.w3_1.y3(key);
  };
  protoOf(HashMap).n1 = function (value) {
    return this.w3_1.n1(value);
  };
  protoOf(HashMap).g3 = function () {
    return new HashMapValues(this.w3_1);
  };
  protoOf(HashMap).p1 = function () {
    var tmp0_elvis_lhs = this.x3_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      // Inline function 'kotlin.also' call
      var this_0 = new HashMapEntrySet(this.w3_1);
      this.x3_1 = this_0;
      tmp = this_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  };
  protoOf(HashMap).o1 = function (key) {
    return this.w3_1.o1(key);
  };
  protoOf(HashMap).i3 = function (key, value) {
    return this.w3_1.i3(key, value);
  };
  protoOf(HashMap).i = function () {
    return this.w3_1.i();
  };
  function HashMap() {
    this.x3_1 = null;
  }
  function HashMapValues(backing) {
    AbstractMutableCollection.call(this);
    this.z3_1 = backing;
  }
  protoOf(HashMapValues).i = function () {
    return this.z3_1.i();
  };
  protoOf(HashMapValues).p = function () {
    return this.z3_1.i() === 0;
  };
  protoOf(HashMapValues).a4 = function (element) {
    return this.z3_1.n1(element);
  };
  protoOf(HashMapValues).h1 = function (element) {
    if (!true)
      return false;
    return this.a4(element);
  };
  protoOf(HashMapValues).b4 = function (element) {
    throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapValues).e = function (element) {
    return this.b4(element);
  };
  protoOf(HashMapValues).c4 = function (elements) {
    throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapValues).m = function (elements) {
    return this.c4(elements);
  };
  protoOf(HashMapValues).f = function () {
    return this.z3_1.d4();
  };
  protoOf(HashMapValues).m2 = function () {
    return this.z3_1.e4();
  };
  function HashMapEntrySet(backing) {
    HashMapEntrySetBase.call(this, backing);
  }
  protoOf(HashMapEntrySet).f = function () {
    return this.g4_1.h4();
  };
  function HashMapEntrySetBase(backing) {
    AbstractMutableSet.call(this);
    this.g4_1 = backing;
  }
  protoOf(HashMapEntrySetBase).i = function () {
    return this.g4_1.i();
  };
  protoOf(HashMapEntrySetBase).p = function () {
    return this.g4_1.i() === 0;
  };
  protoOf(HashMapEntrySetBase).i4 = function (element) {
    return this.g4_1.l4(element);
  };
  protoOf(HashMapEntrySetBase).h1 = function (element) {
    if (!(!(element == null) ? isInterface(element, Entry) : false))
      return false;
    return this.i4((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
  };
  protoOf(HashMapEntrySetBase).o2 = function () {
    return this.g4_1.o2();
  };
  protoOf(HashMapEntrySetBase).j4 = function (element) {
    throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapEntrySetBase).e = function (element) {
    return this.j4((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
  };
  protoOf(HashMapEntrySetBase).m = function (elements) {
    throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(HashMapEntrySetBase).k4 = function (element) {
    return this.g4_1.m4(element);
  };
  protoOf(HashMapEntrySetBase).l2 = function (element) {
    if (!(!(element == null) ? isInterface(element, Entry) : false))
      return false;
    return this.k4((!(element == null) ? isInterface(element, Entry) : false) ? element : THROW_CCE());
  };
  protoOf(HashMapEntrySetBase).i1 = function (elements) {
    return this.g4_1.n4(elements);
  };
  protoOf(HashMapEntrySetBase).m2 = function () {
    return this.g4_1.e4();
  };
  function HashMapValuesDefault$iterator$1($entryIterator) {
    this.o4_1 = $entryIterator;
  }
  protoOf(HashMapValuesDefault$iterator$1).g = function () {
    return this.o4_1.g();
  };
  protoOf(HashMapValuesDefault$iterator$1).h = function () {
    return this.o4_1.h().l1();
  };
  protoOf(HashMapValuesDefault$iterator$1).n2 = function () {
    return this.o4_1.n2();
  };
  function HashMapValuesDefault(backingMap) {
    AbstractMutableCollection.call(this);
    this.p4_1 = backingMap;
  }
  protoOf(HashMapValuesDefault).b4 = function (element) {
    throw UnsupportedOperationException_init_$Create$_0('Add is not supported on values');
  };
  protoOf(HashMapValuesDefault).e = function (element) {
    return this.b4(element);
  };
  protoOf(HashMapValuesDefault).a4 = function (element) {
    return this.p4_1.n1(element);
  };
  protoOf(HashMapValuesDefault).h1 = function (element) {
    if (!true)
      return false;
    return this.a4(element);
  };
  protoOf(HashMapValuesDefault).f = function () {
    var entryIterator = this.p4_1.p1().f();
    return new HashMapValuesDefault$iterator$1(entryIterator);
  };
  protoOf(HashMapValuesDefault).i = function () {
    return this.p4_1.i();
  };
  protoOf(HashMapValuesDefault).m2 = function () {
    return this.p4_1.m2();
  };
  function HashSet_init_$Init$(map, $this) {
    AbstractMutableSet.call($this);
    HashSet.call($this);
    $this.q4_1 = map;
    return $this;
  }
  function HashSet_init_$Init$_0($this) {
    HashSet_init_$Init$(InternalHashMap_init_$Create$(), $this);
    return $this;
  }
  function HashSet_init_$Create$() {
    return HashSet_init_$Init$_0(objectCreate(protoOf(HashSet)));
  }
  function HashSet_init_$Init$_1(elements, $this) {
    HashSet_init_$Init$(InternalHashMap_init_$Create$_0(elements.i()), $this);
    var _iterator__ex2g4s = elements.f();
    while (_iterator__ex2g4s.g()) {
      var element = _iterator__ex2g4s.h();
      $this.q4_1.i3(element, true);
    }
    return $this;
  }
  function HashSet_init_$Init$_2(initialCapacity, loadFactor, $this) {
    HashSet_init_$Init$(InternalHashMap_init_$Create$_1(initialCapacity, loadFactor), $this);
    return $this;
  }
  function HashSet_init_$Init$_3(initialCapacity, $this) {
    HashSet_init_$Init$_2(initialCapacity, 1.0, $this);
    return $this;
  }
  function HashSet_init_$Create$_0(initialCapacity) {
    return HashSet_init_$Init$_3(initialCapacity, objectCreate(protoOf(HashSet)));
  }
  protoOf(HashSet).e = function (element) {
    return this.q4_1.i3(element, true) == null;
  };
  protoOf(HashSet).o2 = function () {
    this.q4_1.o2();
  };
  protoOf(HashSet).h1 = function (element) {
    return this.q4_1.y3(element);
  };
  protoOf(HashSet).p = function () {
    return this.q4_1.i() === 0;
  };
  protoOf(HashSet).f = function () {
    return this.q4_1.r4();
  };
  protoOf(HashSet).l2 = function (element) {
    return !(this.q4_1.s4(element) == null);
  };
  protoOf(HashSet).i = function () {
    return this.q4_1.i();
  };
  function HashSet() {
  }
  function computeHashSize($this, capacity) {
    return takeHighestOneBit(imul(coerceAtLeast(capacity, 1), 3));
  }
  function computeShift($this, hashSize) {
    // Inline function 'kotlin.countLeadingZeroBits' call
    return clz32(hashSize) + 1 | 0;
  }
  function checkForComodification($this) {
    if (!($this.d5_1.a5_1 === $this.f5_1))
      throw ConcurrentModificationException_init_$Create$_0('The backing map has been modified after this entry was obtained.');
  }
  function InternalHashMap_init_$Init$($this) {
    InternalHashMap_init_$Init$_0(8, $this);
    return $this;
  }
  function InternalHashMap_init_$Create$() {
    return InternalHashMap_init_$Init$(objectCreate(protoOf(InternalHashMap)));
  }
  function InternalHashMap_init_$Init$_0(initialCapacity, $this) {
    InternalHashMap.call($this, arrayOfUninitializedElements(initialCapacity), null, new Int32Array(initialCapacity), new Int32Array(computeHashSize(Companion_instance_3, initialCapacity)), 2, 0);
    return $this;
  }
  function InternalHashMap_init_$Create$_0(initialCapacity) {
    return InternalHashMap_init_$Init$_0(initialCapacity, objectCreate(protoOf(InternalHashMap)));
  }
  function InternalHashMap_init_$Init$_1(initialCapacity, loadFactor, $this) {
    InternalHashMap_init_$Init$_0(initialCapacity, $this);
    // Inline function 'kotlin.require' call
    if (!(loadFactor > 0)) {
      var message = 'Non-positive load factor: ' + loadFactor;
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return $this;
  }
  function InternalHashMap_init_$Create$_1(initialCapacity, loadFactor) {
    return InternalHashMap_init_$Init$_1(initialCapacity, loadFactor, objectCreate(protoOf(InternalHashMap)));
  }
  function _get_capacity__a9k9f3($this) {
    return $this.t4_1.length;
  }
  function _get_hashSize__tftcho($this) {
    return $this.w4_1.length;
  }
  function registerModification($this) {
    $this.a5_1 = $this.a5_1 + 1 | 0;
  }
  function ensureExtraCapacity($this, n) {
    if (shouldCompact($this, n)) {
      compact($this, true);
    } else {
      ensureCapacity($this, $this.y4_1 + n | 0);
    }
  }
  function shouldCompact($this, extraCapacity) {
    var spareCapacity = _get_capacity__a9k9f3($this) - $this.y4_1 | 0;
    var gaps = $this.y4_1 - $this.i() | 0;
    return spareCapacity < extraCapacity && (gaps + spareCapacity | 0) >= extraCapacity && gaps >= (_get_capacity__a9k9f3($this) / 4 | 0);
  }
  function ensureCapacity($this, minCapacity) {
    if (minCapacity < 0)
      throw RuntimeException_init_$Create$_0('too many elements');
    if (minCapacity > _get_capacity__a9k9f3($this)) {
      var newSize = Companion_instance_5.g5(_get_capacity__a9k9f3($this), minCapacity);
      $this.t4_1 = copyOfUninitializedElements($this.t4_1, newSize);
      var tmp = $this;
      var tmp0_safe_receiver = $this.u4_1;
      tmp.u4_1 = tmp0_safe_receiver == null ? null : copyOfUninitializedElements(tmp0_safe_receiver, newSize);
      $this.v4_1 = copyOf($this.v4_1, newSize);
      var newHashSize = computeHashSize(Companion_instance_3, newSize);
      if (newHashSize > _get_hashSize__tftcho($this)) {
        rehash($this, newHashSize);
      }
    }
  }
  function allocateValuesArray($this) {
    var curValuesArray = $this.u4_1;
    if (!(curValuesArray == null))
      return curValuesArray;
    var newValuesArray = arrayOfUninitializedElements(_get_capacity__a9k9f3($this));
    $this.u4_1 = newValuesArray;
    return newValuesArray;
  }
  function hash($this, key) {
    return key == null ? 0 : imul(hashCode_0(key), -1640531527) >>> $this.z4_1 | 0;
  }
  function compact($this, updateHashArray) {
    var i = 0;
    var j = 0;
    var valuesArray = $this.u4_1;
    while (i < $this.y4_1) {
      var hash = $this.v4_1[i];
      if (hash >= 0) {
        $this.t4_1[j] = $this.t4_1[i];
        if (!(valuesArray == null)) {
          valuesArray[j] = valuesArray[i];
        }
        if (updateHashArray) {
          $this.v4_1[j] = hash;
          $this.w4_1[hash] = j + 1 | 0;
        }
        j = j + 1 | 0;
      }
      i = i + 1 | 0;
    }
    resetRange($this.t4_1, j, $this.y4_1);
    if (valuesArray == null)
      null;
    else {
      resetRange(valuesArray, j, $this.y4_1);
    }
    $this.y4_1 = j;
  }
  function rehash($this, newHashSize) {
    registerModification($this);
    if ($this.y4_1 > $this.b5_1) {
      compact($this, false);
    }
    $this.w4_1 = new Int32Array(newHashSize);
    $this.z4_1 = computeShift(Companion_instance_3, newHashSize);
    var i = 0;
    while (i < $this.y4_1) {
      var _unary__edvuaz = i;
      i = _unary__edvuaz + 1 | 0;
      if (!putRehash($this, _unary__edvuaz)) {
        throw IllegalStateException_init_$Create$_0('This cannot happen with fixed magic multiplier and grow-only hash array. Have object hashCodes changed?');
      }
    }
  }
  function putRehash($this, i) {
    var hash_0 = hash($this, $this.t4_1[i]);
    var probesLeft = $this.x4_1;
    while (true) {
      var index = $this.w4_1[hash_0];
      if (index === 0) {
        $this.w4_1[hash_0] = i + 1 | 0;
        $this.v4_1[i] = hash_0;
        return true;
      }
      probesLeft = probesLeft - 1 | 0;
      if (probesLeft < 0)
        return false;
      var _unary__edvuaz = hash_0;
      hash_0 = _unary__edvuaz - 1 | 0;
      if (_unary__edvuaz === 0)
        hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
    }
  }
  function findKey($this, key) {
    var hash_0 = hash($this, key);
    var probesLeft = $this.x4_1;
    while (true) {
      var index = $this.w4_1[hash_0];
      if (index === 0)
        return -1;
      if (equals($this.t4_1[index - 1 | 0], key))
        return index - 1 | 0;
      probesLeft = probesLeft - 1 | 0;
      if (probesLeft < 0)
        return -1;
      var _unary__edvuaz = hash_0;
      hash_0 = _unary__edvuaz - 1 | 0;
      if (_unary__edvuaz === 0)
        hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
    }
  }
  function findValue($this, value) {
    var i = $this.y4_1;
    $l$loop: while (true) {
      i = i - 1 | 0;
      if (!(i >= 0)) {
        break $l$loop;
      }
      if ($this.v4_1[i] >= 0 && equals(ensureNotNull($this.u4_1)[i], value))
        return i;
    }
    return -1;
  }
  function addKey($this, key) {
    $this.e4();
    retry: while (true) {
      var hash_0 = hash($this, key);
      var tentativeMaxProbeDistance = coerceAtMost(imul($this.x4_1, 2), _get_hashSize__tftcho($this) / 2 | 0);
      var probeDistance = 0;
      while (true) {
        var index = $this.w4_1[hash_0];
        if (index === 0) {
          if ($this.y4_1 >= _get_capacity__a9k9f3($this)) {
            ensureExtraCapacity($this, 1);
            continue retry;
          }
          var _unary__edvuaz = $this.y4_1;
          $this.y4_1 = _unary__edvuaz + 1 | 0;
          var putIndex = _unary__edvuaz;
          $this.t4_1[putIndex] = key;
          $this.v4_1[putIndex] = hash_0;
          $this.w4_1[hash_0] = putIndex + 1 | 0;
          $this.b5_1 = $this.b5_1 + 1 | 0;
          registerModification($this);
          if (probeDistance > $this.x4_1)
            $this.x4_1 = probeDistance;
          return putIndex;
        }
        if (equals($this.t4_1[index - 1 | 0], key)) {
          return -index | 0;
        }
        probeDistance = probeDistance + 1 | 0;
        if (probeDistance > tentativeMaxProbeDistance) {
          rehash($this, imul(_get_hashSize__tftcho($this), 2));
          continue retry;
        }
        var _unary__edvuaz_0 = hash_0;
        hash_0 = _unary__edvuaz_0 - 1 | 0;
        if (_unary__edvuaz_0 === 0)
          hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
      }
    }
  }
  function removeEntryAt($this, index) {
    resetAt($this.t4_1, index);
    var tmp0_safe_receiver = $this.u4_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      resetAt(tmp0_safe_receiver, index);
    }
    removeHashAt($this, $this.v4_1[index]);
    $this.v4_1[index] = -1;
    $this.b5_1 = $this.b5_1 - 1 | 0;
    registerModification($this);
  }
  function removeHashAt($this, removedHash) {
    var hash_0 = removedHash;
    var hole = removedHash;
    var probeDistance = 0;
    while (true) {
      var _unary__edvuaz = hash_0;
      hash_0 = _unary__edvuaz - 1 | 0;
      if (_unary__edvuaz === 0)
        hash_0 = _get_hashSize__tftcho($this) - 1 | 0;
      var index = $this.w4_1[hash_0];
      probeDistance = probeDistance + 1 | 0;
      if (probeDistance > $this.x4_1) {
        $this.w4_1[hole] = 0;
        return Unit_instance;
      }
      if (index === 0) {
        $this.w4_1[hole] = 0;
        return Unit_instance;
      }
      var otherHash = hash($this, $this.t4_1[index - 1 | 0]);
      if (((otherHash - hash_0 | 0) & (_get_hashSize__tftcho($this) - 1 | 0)) >= probeDistance) {
        $this.w4_1[hole] = index;
        $this.v4_1[index - 1 | 0] = hole;
        hole = hash_0;
        probeDistance = 0;
      }
    }
  }
  function contentEquals_0($this, other) {
    return $this.b5_1 === other.i() && $this.n4(other.p1());
  }
  function Companion_3() {
    this.h5_1 = -1640531527;
    this.i5_1 = 8;
    this.j5_1 = 2;
    this.k5_1 = -1;
  }
  var Companion_instance_3;
  function Companion_getInstance_3() {
    return Companion_instance_3;
  }
  function Itr(map) {
    this.l5_1 = map;
    this.m5_1 = 0;
    this.n5_1 = -1;
    this.o5_1 = this.l5_1.a5_1;
    this.p5();
  }
  protoOf(Itr).p5 = function () {
    while (this.m5_1 < this.l5_1.y4_1 && this.l5_1.v4_1[this.m5_1] < 0) {
      this.m5_1 = this.m5_1 + 1 | 0;
    }
  };
  protoOf(Itr).g = function () {
    return this.m5_1 < this.l5_1.y4_1;
  };
  protoOf(Itr).n2 = function () {
    this.q5();
    // Inline function 'kotlin.check' call
    if (!!(this.n5_1 === -1)) {
      var message = 'Call next() before removing element from the iterator.';
      throw IllegalStateException_init_$Create$_0(toString_1(message));
    }
    this.l5_1.e4();
    removeEntryAt(this.l5_1, this.n5_1);
    this.n5_1 = -1;
    this.o5_1 = this.l5_1.a5_1;
  };
  protoOf(Itr).q5 = function () {
    if (!(this.l5_1.a5_1 === this.o5_1))
      throw ConcurrentModificationException_init_$Create$();
  };
  function KeysItr(map) {
    Itr.call(this, map);
  }
  protoOf(KeysItr).h = function () {
    this.q5();
    if (this.m5_1 >= this.l5_1.y4_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.m5_1;
    this.m5_1 = _unary__edvuaz + 1 | 0;
    tmp.n5_1 = _unary__edvuaz;
    var result = this.l5_1.t4_1[this.n5_1];
    this.p5();
    return result;
  };
  function ValuesItr(map) {
    Itr.call(this, map);
  }
  protoOf(ValuesItr).h = function () {
    this.q5();
    if (this.m5_1 >= this.l5_1.y4_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.m5_1;
    this.m5_1 = _unary__edvuaz + 1 | 0;
    tmp.n5_1 = _unary__edvuaz;
    var result = ensureNotNull(this.l5_1.u4_1)[this.n5_1];
    this.p5();
    return result;
  };
  function EntriesItr(map) {
    Itr.call(this, map);
  }
  protoOf(EntriesItr).h = function () {
    this.q5();
    if (this.m5_1 >= this.l5_1.y4_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.m5_1;
    this.m5_1 = _unary__edvuaz + 1 | 0;
    tmp.n5_1 = _unary__edvuaz;
    var result = new EntryRef(this.l5_1, this.n5_1);
    this.p5();
    return result;
  };
  protoOf(EntriesItr).d6 = function () {
    if (this.m5_1 >= this.l5_1.y4_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.m5_1;
    this.m5_1 = _unary__edvuaz + 1 | 0;
    tmp.n5_1 = _unary__edvuaz;
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver = this.l5_1.t4_1[this.n5_1];
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode_0(tmp0_safe_receiver);
    var tmp_0 = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver_0 = ensureNotNull(this.l5_1.u4_1)[this.n5_1];
    var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode_0(tmp0_safe_receiver_0);
    var result = tmp_0 ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
    this.p5();
    return result;
  };
  protoOf(EntriesItr).e6 = function (sb) {
    if (this.m5_1 >= this.l5_1.y4_1)
      throw NoSuchElementException_init_$Create$();
    var tmp = this;
    var _unary__edvuaz = this.m5_1;
    this.m5_1 = _unary__edvuaz + 1 | 0;
    tmp.n5_1 = _unary__edvuaz;
    var key = this.l5_1.t4_1[this.n5_1];
    if (equals(key, this.l5_1))
      sb.h6('(this Map)');
    else
      sb.g6(key);
    sb.i6(_Char___init__impl__6a9atx(61));
    var value = ensureNotNull(this.l5_1.u4_1)[this.n5_1];
    if (equals(value, this.l5_1))
      sb.h6('(this Map)');
    else
      sb.g6(value);
    this.p5();
  };
  function EntryRef(map, index) {
    this.d5_1 = map;
    this.e5_1 = index;
    this.f5_1 = this.d5_1.a5_1;
  }
  protoOf(EntryRef).k1 = function () {
    checkForComodification(this);
    return this.d5_1.t4_1[this.e5_1];
  };
  protoOf(EntryRef).l1 = function () {
    checkForComodification(this);
    return ensureNotNull(this.d5_1.u4_1)[this.e5_1];
  };
  protoOf(EntryRef).equals = function (other) {
    var tmp;
    var tmp_0;
    if (!(other == null) ? isInterface(other, Entry) : false) {
      tmp_0 = equals(other.k1(), this.k1());
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = equals(other.l1(), this.l1());
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(EntryRef).hashCode = function () {
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver = this.k1();
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : hashCode_0(tmp0_safe_receiver);
    var tmp = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
    // Inline function 'kotlin.hashCode' call
    var tmp0_safe_receiver_0 = this.l1();
    var tmp1_elvis_lhs_0 = tmp0_safe_receiver_0 == null ? null : hashCode_0(tmp0_safe_receiver_0);
    return tmp ^ (tmp1_elvis_lhs_0 == null ? 0 : tmp1_elvis_lhs_0);
  };
  protoOf(EntryRef).toString = function () {
    return toString_0(this.k1()) + '=' + toString_0(this.l1());
  };
  function InternalHashMap(keysArray, valuesArray, presenceArray, hashArray, maxProbeDistance, length) {
    this.t4_1 = keysArray;
    this.u4_1 = valuesArray;
    this.v4_1 = presenceArray;
    this.w4_1 = hashArray;
    this.x4_1 = maxProbeDistance;
    this.y4_1 = length;
    this.z4_1 = computeShift(Companion_instance_3, _get_hashSize__tftcho(this));
    this.a5_1 = 0;
    this.b5_1 = 0;
    this.c5_1 = false;
  }
  protoOf(InternalHashMap).i = function () {
    return this.b5_1;
  };
  protoOf(InternalHashMap).n1 = function (value) {
    return findValue(this, value) >= 0;
  };
  protoOf(InternalHashMap).o1 = function (key) {
    var index = findKey(this, key);
    if (index < 0)
      return null;
    return ensureNotNull(this.u4_1)[index];
  };
  protoOf(InternalHashMap).y3 = function (key) {
    return findKey(this, key) >= 0;
  };
  protoOf(InternalHashMap).i3 = function (key, value) {
    var index = addKey(this, key);
    var valuesArray = allocateValuesArray(this);
    if (index < 0) {
      var oldValue = valuesArray[(-index | 0) - 1 | 0];
      valuesArray[(-index | 0) - 1 | 0] = value;
      return oldValue;
    } else {
      valuesArray[index] = value;
      return null;
    }
  };
  protoOf(InternalHashMap).s4 = function (key) {
    this.e4();
    var index = findKey(this, key);
    if (index < 0)
      return null;
    var oldValue = ensureNotNull(this.u4_1)[index];
    removeEntryAt(this, index);
    return oldValue;
  };
  protoOf(InternalHashMap).o2 = function () {
    this.e4();
    var inductionVariable = 0;
    var last = this.y4_1 - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var hash = this.v4_1[i];
        if (hash >= 0) {
          this.w4_1[hash] = 0;
          this.v4_1[i] = -1;
        }
      }
       while (!(i === last));
    resetRange(this.t4_1, 0, this.y4_1);
    var tmp0_safe_receiver = this.u4_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      resetRange(tmp0_safe_receiver, 0, this.y4_1);
    }
    this.b5_1 = 0;
    this.y4_1 = 0;
    registerModification(this);
  };
  protoOf(InternalHashMap).equals = function (other) {
    var tmp;
    if (other === this) {
      tmp = true;
    } else {
      var tmp_0;
      if (!(other == null) ? isInterface(other, KtMap) : false) {
        tmp_0 = contentEquals_0(this, other);
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(InternalHashMap).hashCode = function () {
    var result = 0;
    var it = this.h4();
    while (it.g()) {
      result = result + it.d6() | 0;
    }
    return result;
  };
  protoOf(InternalHashMap).toString = function () {
    var sb = StringBuilder_init_$Create$(2 + imul(this.b5_1, 3) | 0);
    sb.h6('{');
    var i = 0;
    var it = this.h4();
    while (it.g()) {
      if (i > 0) {
        sb.h6(', ');
      }
      it.e6(sb);
      i = i + 1 | 0;
    }
    sb.h6('}');
    return sb.toString();
  };
  protoOf(InternalHashMap).e4 = function () {
    if (this.c5_1)
      throw UnsupportedOperationException_init_$Create$();
  };
  protoOf(InternalHashMap).l4 = function (entry) {
    var index = findKey(this, entry.k1());
    if (index < 0)
      return false;
    return equals(ensureNotNull(this.u4_1)[index], entry.l1());
  };
  protoOf(InternalHashMap).j6 = function (entry) {
    return this.l4(isInterface(entry, Entry) ? entry : THROW_CCE());
  };
  protoOf(InternalHashMap).m4 = function (entry) {
    this.e4();
    var index = findKey(this, entry.k1());
    if (index < 0)
      return false;
    if (!equals(ensureNotNull(this.u4_1)[index], entry.l1()))
      return false;
    removeEntryAt(this, index);
    return true;
  };
  protoOf(InternalHashMap).r4 = function () {
    return new KeysItr(this);
  };
  protoOf(InternalHashMap).d4 = function () {
    return new ValuesItr(this);
  };
  protoOf(InternalHashMap).h4 = function () {
    return new EntriesItr(this);
  };
  function InternalMap() {
  }
  function LinkedHashSet_init_$Init$($this) {
    HashSet_init_$Init$_0($this);
    LinkedHashSet.call($this);
    return $this;
  }
  function LinkedHashSet_init_$Create$() {
    return LinkedHashSet_init_$Init$(objectCreate(protoOf(LinkedHashSet)));
  }
  function LinkedHashSet_init_$Init$_0(elements, $this) {
    HashSet_init_$Init$_1(elements, $this);
    LinkedHashSet.call($this);
    return $this;
  }
  function LinkedHashSet_init_$Create$_0(elements) {
    return LinkedHashSet_init_$Init$_0(elements, objectCreate(protoOf(LinkedHashSet)));
  }
  function LinkedHashSet_init_$Init$_1(initialCapacity, loadFactor, $this) {
    HashSet_init_$Init$_2(initialCapacity, loadFactor, $this);
    LinkedHashSet.call($this);
    return $this;
  }
  function LinkedHashSet_init_$Init$_2(initialCapacity, $this) {
    LinkedHashSet_init_$Init$_1(initialCapacity, 1.0, $this);
    return $this;
  }
  function LinkedHashSet_init_$Create$_1(initialCapacity) {
    return LinkedHashSet_init_$Init$_2(initialCapacity, objectCreate(protoOf(LinkedHashSet)));
  }
  protoOf(LinkedHashSet).m2 = function () {
    return this.q4_1.e4();
  };
  function LinkedHashSet() {
  }
  function RandomAccess() {
  }
  function UnsupportedOperationException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    UnsupportedOperationException.call($this);
    return $this;
  }
  function UnsupportedOperationException_init_$Create$() {
    var tmp = UnsupportedOperationException_init_$Init$(objectCreate(protoOf(UnsupportedOperationException)));
    captureStack(tmp, UnsupportedOperationException_init_$Create$);
    return tmp;
  }
  function UnsupportedOperationException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    UnsupportedOperationException.call($this);
    return $this;
  }
  function UnsupportedOperationException_init_$Create$_0(message) {
    var tmp = UnsupportedOperationException_init_$Init$_0(message, objectCreate(protoOf(UnsupportedOperationException)));
    captureStack(tmp, UnsupportedOperationException_init_$Create$_0);
    return tmp;
  }
  function UnsupportedOperationException() {
    captureStack(this, UnsupportedOperationException);
  }
  function IllegalArgumentException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    IllegalArgumentException.call($this);
    return $this;
  }
  function IllegalArgumentException_init_$Create$() {
    var tmp = IllegalArgumentException_init_$Init$(objectCreate(protoOf(IllegalArgumentException)));
    captureStack(tmp, IllegalArgumentException_init_$Create$);
    return tmp;
  }
  function IllegalArgumentException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    IllegalArgumentException.call($this);
    return $this;
  }
  function IllegalArgumentException_init_$Create$_0(message) {
    var tmp = IllegalArgumentException_init_$Init$_0(message, objectCreate(protoOf(IllegalArgumentException)));
    captureStack(tmp, IllegalArgumentException_init_$Create$_0);
    return tmp;
  }
  function IllegalArgumentException() {
    captureStack(this, IllegalArgumentException);
  }
  function RuntimeException_init_$Init$($this) {
    Exception_init_$Init$($this);
    RuntimeException.call($this);
    return $this;
  }
  function RuntimeException_init_$Create$() {
    var tmp = RuntimeException_init_$Init$(objectCreate(protoOf(RuntimeException)));
    captureStack(tmp, RuntimeException_init_$Create$);
    return tmp;
  }
  function RuntimeException_init_$Init$_0(message, $this) {
    Exception_init_$Init$_0(message, $this);
    RuntimeException.call($this);
    return $this;
  }
  function RuntimeException_init_$Create$_0(message) {
    var tmp = RuntimeException_init_$Init$_0(message, objectCreate(protoOf(RuntimeException)));
    captureStack(tmp, RuntimeException_init_$Create$_0);
    return tmp;
  }
  function RuntimeException() {
    captureStack(this, RuntimeException);
  }
  function Exception_init_$Init$($this) {
    extendThrowable($this);
    Exception.call($this);
    return $this;
  }
  function Exception_init_$Create$() {
    var tmp = Exception_init_$Init$(objectCreate(protoOf(Exception)));
    captureStack(tmp, Exception_init_$Create$);
    return tmp;
  }
  function Exception_init_$Init$_0(message, $this) {
    extendThrowable($this, message);
    Exception.call($this);
    return $this;
  }
  function Exception_init_$Create$_0(message) {
    var tmp = Exception_init_$Init$_0(message, objectCreate(protoOf(Exception)));
    captureStack(tmp, Exception_init_$Create$_0);
    return tmp;
  }
  function Exception() {
    captureStack(this, Exception);
  }
  function NoSuchElementException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    NoSuchElementException.call($this);
    return $this;
  }
  function NoSuchElementException_init_$Create$() {
    var tmp = NoSuchElementException_init_$Init$(objectCreate(protoOf(NoSuchElementException)));
    captureStack(tmp, NoSuchElementException_init_$Create$);
    return tmp;
  }
  function NoSuchElementException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    NoSuchElementException.call($this);
    return $this;
  }
  function NoSuchElementException_init_$Create$_0(message) {
    var tmp = NoSuchElementException_init_$Init$_0(message, objectCreate(protoOf(NoSuchElementException)));
    captureStack(tmp, NoSuchElementException_init_$Create$_0);
    return tmp;
  }
  function NoSuchElementException() {
    captureStack(this, NoSuchElementException);
  }
  function IndexOutOfBoundsException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    IndexOutOfBoundsException.call($this);
    return $this;
  }
  function IndexOutOfBoundsException_init_$Create$() {
    var tmp = IndexOutOfBoundsException_init_$Init$(objectCreate(protoOf(IndexOutOfBoundsException)));
    captureStack(tmp, IndexOutOfBoundsException_init_$Create$);
    return tmp;
  }
  function IndexOutOfBoundsException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    IndexOutOfBoundsException.call($this);
    return $this;
  }
  function IndexOutOfBoundsException_init_$Create$_0(message) {
    var tmp = IndexOutOfBoundsException_init_$Init$_0(message, objectCreate(protoOf(IndexOutOfBoundsException)));
    captureStack(tmp, IndexOutOfBoundsException_init_$Create$_0);
    return tmp;
  }
  function IndexOutOfBoundsException() {
    captureStack(this, IndexOutOfBoundsException);
  }
  function IllegalStateException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    IllegalStateException.call($this);
    return $this;
  }
  function IllegalStateException_init_$Create$() {
    var tmp = IllegalStateException_init_$Init$(objectCreate(protoOf(IllegalStateException)));
    captureStack(tmp, IllegalStateException_init_$Create$);
    return tmp;
  }
  function IllegalStateException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    IllegalStateException.call($this);
    return $this;
  }
  function IllegalStateException_init_$Create$_0(message) {
    var tmp = IllegalStateException_init_$Init$_0(message, objectCreate(protoOf(IllegalStateException)));
    captureStack(tmp, IllegalStateException_init_$Create$_0);
    return tmp;
  }
  function IllegalStateException() {
    captureStack(this, IllegalStateException);
  }
  function ConcurrentModificationException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    ConcurrentModificationException.call($this);
    return $this;
  }
  function ConcurrentModificationException_init_$Create$() {
    var tmp = ConcurrentModificationException_init_$Init$(objectCreate(protoOf(ConcurrentModificationException)));
    captureStack(tmp, ConcurrentModificationException_init_$Create$);
    return tmp;
  }
  function ConcurrentModificationException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    ConcurrentModificationException.call($this);
    return $this;
  }
  function ConcurrentModificationException_init_$Create$_0(message) {
    var tmp = ConcurrentModificationException_init_$Init$_0(message, objectCreate(protoOf(ConcurrentModificationException)));
    captureStack(tmp, ConcurrentModificationException_init_$Create$_0);
    return tmp;
  }
  function ConcurrentModificationException() {
    captureStack(this, ConcurrentModificationException);
  }
  function ArithmeticException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    ArithmeticException.call($this);
    return $this;
  }
  function ArithmeticException_init_$Create$() {
    var tmp = ArithmeticException_init_$Init$(objectCreate(protoOf(ArithmeticException)));
    captureStack(tmp, ArithmeticException_init_$Create$);
    return tmp;
  }
  function ArithmeticException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    ArithmeticException.call($this);
    return $this;
  }
  function ArithmeticException_init_$Create$_0(message) {
    var tmp = ArithmeticException_init_$Init$_0(message, objectCreate(protoOf(ArithmeticException)));
    captureStack(tmp, ArithmeticException_init_$Create$_0);
    return tmp;
  }
  function ArithmeticException() {
    captureStack(this, ArithmeticException);
  }
  function UninitializedPropertyAccessException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    UninitializedPropertyAccessException.call($this);
    return $this;
  }
  function UninitializedPropertyAccessException_init_$Create$() {
    var tmp = UninitializedPropertyAccessException_init_$Init$(objectCreate(protoOf(UninitializedPropertyAccessException)));
    captureStack(tmp, UninitializedPropertyAccessException_init_$Create$);
    return tmp;
  }
  function UninitializedPropertyAccessException_init_$Init$_0(message, $this) {
    RuntimeException_init_$Init$_0(message, $this);
    UninitializedPropertyAccessException.call($this);
    return $this;
  }
  function UninitializedPropertyAccessException_init_$Create$_0(message) {
    var tmp = UninitializedPropertyAccessException_init_$Init$_0(message, objectCreate(protoOf(UninitializedPropertyAccessException)));
    captureStack(tmp, UninitializedPropertyAccessException_init_$Create$_0);
    return tmp;
  }
  function UninitializedPropertyAccessException() {
    captureStack(this, UninitializedPropertyAccessException);
  }
  function NumberFormatException_init_$Init$($this) {
    IllegalArgumentException_init_$Init$($this);
    NumberFormatException.call($this);
    return $this;
  }
  function NumberFormatException_init_$Create$() {
    var tmp = NumberFormatException_init_$Init$(objectCreate(protoOf(NumberFormatException)));
    captureStack(tmp, NumberFormatException_init_$Create$);
    return tmp;
  }
  function NumberFormatException_init_$Init$_0(message, $this) {
    IllegalArgumentException_init_$Init$_0(message, $this);
    NumberFormatException.call($this);
    return $this;
  }
  function NumberFormatException_init_$Create$_0(message) {
    var tmp = NumberFormatException_init_$Init$_0(message, objectCreate(protoOf(NumberFormatException)));
    captureStack(tmp, NumberFormatException_init_$Create$_0);
    return tmp;
  }
  function NumberFormatException() {
    captureStack(this, NumberFormatException);
  }
  function AssertionError_init_$Init$($this) {
    Error_init_$Init$($this);
    AssertionError.call($this);
    return $this;
  }
  function AssertionError_init_$Create$() {
    var tmp = AssertionError_init_$Init$(objectCreate(protoOf(AssertionError)));
    captureStack(tmp, AssertionError_init_$Create$);
    return tmp;
  }
  function AssertionError_init_$Init$_0(message, $this) {
    var tmp = message == null ? null : toString_1(message);
    Error_init_$Init$_0(tmp, message instanceof Error ? message : null, $this);
    AssertionError.call($this);
    return $this;
  }
  function AssertionError_init_$Create$_0(message) {
    var tmp = AssertionError_init_$Init$_0(message, objectCreate(protoOf(AssertionError)));
    captureStack(tmp, AssertionError_init_$Create$_0);
    return tmp;
  }
  function AssertionError() {
    captureStack(this, AssertionError);
  }
  function Error_init_$Init$($this) {
    extendThrowable($this);
    Error_0.call($this);
    return $this;
  }
  function Error_init_$Create$() {
    var tmp = Error_init_$Init$(objectCreate(protoOf(Error_0)));
    captureStack(tmp, Error_init_$Create$);
    return tmp;
  }
  function Error_init_$Init$_0(message, cause, $this) {
    extendThrowable($this, message, cause);
    Error_0.call($this);
    return $this;
  }
  function Error_0() {
    captureStack(this, Error_0);
  }
  function NoWhenBranchMatchedException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    NoWhenBranchMatchedException.call($this);
    return $this;
  }
  function NoWhenBranchMatchedException_init_$Create$() {
    var tmp = NoWhenBranchMatchedException_init_$Init$(objectCreate(protoOf(NoWhenBranchMatchedException)));
    captureStack(tmp, NoWhenBranchMatchedException_init_$Create$);
    return tmp;
  }
  function NoWhenBranchMatchedException() {
    captureStack(this, NoWhenBranchMatchedException);
  }
  function NullPointerException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    NullPointerException.call($this);
    return $this;
  }
  function NullPointerException_init_$Create$() {
    var tmp = NullPointerException_init_$Init$(objectCreate(protoOf(NullPointerException)));
    captureStack(tmp, NullPointerException_init_$Create$);
    return tmp;
  }
  function NullPointerException() {
    captureStack(this, NullPointerException);
  }
  function ClassCastException_init_$Init$($this) {
    RuntimeException_init_$Init$($this);
    ClassCastException.call($this);
    return $this;
  }
  function ClassCastException_init_$Create$() {
    var tmp = ClassCastException_init_$Init$(objectCreate(protoOf(ClassCastException)));
    captureStack(tmp, ClassCastException_init_$Create$);
    return tmp;
  }
  function ClassCastException() {
    captureStack(this, ClassCastException);
  }
  function fillFrom(src, dst) {
    var srcLen = src.length;
    var dstLen = dst.length;
    var index = 0;
    // Inline function 'kotlin.js.unsafeCast' call
    var arr = dst;
    while (index < srcLen && index < dstLen) {
      var tmp = index;
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      arr[tmp] = src[_unary__edvuaz];
    }
    return dst;
  }
  function arrayCopyResize(source, newSize, defaultValue) {
    // Inline function 'kotlin.js.unsafeCast' call
    var result = source.slice(0, newSize);
    // Inline function 'kotlin.copyArrayType' call
    if (source.$type$ !== undefined) {
      result.$type$ = source.$type$;
    }
    var index = source.length;
    if (newSize > index) {
      // Inline function 'kotlin.js.asDynamic' call
      result.length = newSize;
      while (index < newSize) {
        var _unary__edvuaz = index;
        index = _unary__edvuaz + 1 | 0;
        result[_unary__edvuaz] = defaultValue;
      }
    }
    return result;
  }
  function lazy(initializer) {
    return new UnsafeLazyImpl(initializer);
  }
  function abs_0(n) {
    return n < 0 ? -n | 0 : n;
  }
  function roundToInt(_this__u8e3s4) {
    var tmp;
    if (isNaN_0(_this__u8e3s4)) {
      throw IllegalArgumentException_init_$Create$_0('Cannot round NaN value.');
    } else if (_this__u8e3s4 > 2147483647) {
      tmp = 2147483647;
    } else if (_this__u8e3s4 < -2147483648) {
      tmp = -2147483648;
    } else {
      tmp = numberToInt(Math.round(_this__u8e3s4));
    }
    return tmp;
  }
  function nextDown(_this__u8e3s4) {
    var tmp;
    if (isNaN_0(_this__u8e3s4) || _this__u8e3s4 === -Infinity) {
      tmp = _this__u8e3s4;
    } else if (_this__u8e3s4 === 0.0) {
      tmp = -4.9E-324;
    } else {
      var tmp0 = toRawBits_0(_this__u8e3s4);
      // Inline function 'kotlin.Long.plus' call
      var other = _this__u8e3s4 > 0 ? -1 : 1;
      // Inline function 'kotlin.fromBits' call
      var bits = add(tmp0, fromInt(other));
      tmp = doubleFromBits(bits);
    }
    return tmp;
  }
  function roundToLong(_this__u8e3s4) {
    var tmp;
    if (isNaN_0(_this__u8e3s4)) {
      throw IllegalArgumentException_init_$Create$_0('Cannot round NaN value.');
    } else if (_this__u8e3s4 > toNumber(new Long(-1, 2147483647))) {
      tmp = new Long(-1, 2147483647);
    } else if (_this__u8e3s4 < toNumber(new Long(0, -2147483648))) {
      tmp = new Long(0, -2147483648);
    } else {
      tmp = numberToLong(Math.round(_this__u8e3s4));
    }
    return tmp;
  }
  function get_INV_2_26() {
    _init_properties_PlatformRandom_kt__6kjv62();
    return INV_2_26;
  }
  var INV_2_26;
  function get_INV_2_53() {
    _init_properties_PlatformRandom_kt__6kjv62();
    return INV_2_53;
  }
  var INV_2_53;
  function doubleFromParts(hi26, low27) {
    _init_properties_PlatformRandom_kt__6kjv62();
    return hi26 * get_INV_2_26() + low27 * get_INV_2_53();
  }
  function defaultPlatformRandom() {
    _init_properties_PlatformRandom_kt__6kjv62();
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp$ret$0 = Math.random() * Math.pow(2, 32) | 0;
    return Random_0(tmp$ret$0);
  }
  var properties_initialized_PlatformRandom_kt_uibhw8;
  function _init_properties_PlatformRandom_kt__6kjv62() {
    if (!properties_initialized_PlatformRandom_kt_uibhw8) {
      properties_initialized_PlatformRandom_kt_uibhw8 = true;
      // Inline function 'kotlin.math.pow' call
      INV_2_26 = Math.pow(2.0, -26);
      // Inline function 'kotlin.math.pow' call
      INV_2_53 = Math.pow(2.0, -53);
    }
  }
  function PrimitiveKClassImpl(jClass, simpleName, isInstanceFunction) {
    KClassImpl.call(this);
    this.n6_1 = jClass;
    this.o6_1 = simpleName;
    this.p6_1 = isInstanceFunction;
  }
  protoOf(PrimitiveKClassImpl).q6 = function () {
    return this.n6_1;
  };
  protoOf(PrimitiveKClassImpl).r6 = function () {
    return this.o6_1;
  };
  function KClassImpl() {
  }
  protoOf(KClassImpl).equals = function (other) {
    var tmp;
    if (other instanceof NothingKClassImpl) {
      tmp = false;
    } else {
      if (other instanceof KClassImpl) {
        tmp = (equals(this.q6(), other.q6()) && this.r6() == other.r6());
      } else {
        tmp = false;
      }
    }
    return tmp;
  };
  protoOf(KClassImpl).hashCode = function () {
    var tmp0_safe_receiver = this.r6();
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : getStringHashCode(tmp0_safe_receiver);
    return tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  };
  protoOf(KClassImpl).toString = function () {
    return 'class ' + this.r6();
  };
  function NothingKClassImpl() {
  }
  function KProperty0() {
  }
  function StringBuilder_init_$Init$(capacity, $this) {
    StringBuilder_init_$Init$_0($this);
    return $this;
  }
  function StringBuilder_init_$Create$(capacity) {
    return StringBuilder_init_$Init$(capacity, objectCreate(protoOf(StringBuilder)));
  }
  function StringBuilder_init_$Init$_0($this) {
    StringBuilder.call($this, '');
    return $this;
  }
  function StringBuilder_init_$Create$_0() {
    return StringBuilder_init_$Init$_0(objectCreate(protoOf(StringBuilder)));
  }
  function StringBuilder(content) {
    this.f6_1 = content;
  }
  protoOf(StringBuilder).a = function () {
    // Inline function 'kotlin.js.asDynamic' call
    return this.f6_1.length;
  };
  protoOf(StringBuilder).b = function (index) {
    // Inline function 'kotlin.text.getOrElse' call
    var this_0 = this.f6_1;
    var tmp;
    if (0 <= index ? index <= (charSequenceLength(this_0) - 1 | 0) : false) {
      tmp = charSequenceGet(this_0, index);
    } else {
      throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', length: ' + this.a() + '}');
    }
    return tmp;
  };
  protoOf(StringBuilder).c = function (startIndex, endIndex) {
    return substring(this.f6_1, startIndex, endIndex);
  };
  protoOf(StringBuilder).i6 = function (value) {
    this.f6_1 = this.f6_1 + toString(value);
    return this;
  };
  protoOf(StringBuilder).d = function (value) {
    this.f6_1 = this.f6_1 + toString_0(value);
    return this;
  };
  protoOf(StringBuilder).g6 = function (value) {
    this.f6_1 = this.f6_1 + toString_0(value);
    return this;
  };
  protoOf(StringBuilder).s6 = function (value) {
    return this.h6(value.toString());
  };
  protoOf(StringBuilder).t6 = function (value) {
    return this.h6(value.toString());
  };
  protoOf(StringBuilder).h6 = function (value) {
    var tmp = this;
    var tmp_0 = this.f6_1;
    tmp.f6_1 = tmp_0 + (value == null ? 'null' : value);
    return this;
  };
  protoOf(StringBuilder).u6 = function (index, value) {
    Companion_instance_5.y2(index, this.a());
    this.f6_1 = substring(this.f6_1, 0, index) + toString(value) + substring_0(this.f6_1, index);
    return this;
  };
  protoOf(StringBuilder).toString = function () {
    return this.f6_1;
  };
  protoOf(StringBuilder).v6 = function (value, startIndex, endIndex) {
    var stringCsq = toString_1(value);
    Companion_instance_5.w6(startIndex, endIndex, stringCsq.length);
    this.f6_1 = this.f6_1 + substring(stringCsq, startIndex, endIndex);
    return this;
  };
  function uppercaseChar(_this__u8e3s4) {
    // Inline function 'kotlin.text.uppercase' call
    // Inline function 'kotlin.js.asDynamic' call
    // Inline function 'kotlin.js.unsafeCast' call
    var uppercase = toString(_this__u8e3s4).toUpperCase();
    return uppercase.length > 1 ? _this__u8e3s4 : charCodeAt(uppercase, 0);
  }
  function isWhitespace(_this__u8e3s4) {
    return isWhitespaceImpl(_this__u8e3s4);
  }
  function checkRadix(radix) {
    if (!(2 <= radix ? radix <= 36 : false)) {
      throw IllegalArgumentException_init_$Create$_0('radix ' + radix + ' was not in valid range 2..36');
    }
    return radix;
  }
  function toString_2(_this__u8e3s4, radix) {
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.toString(checkRadix(radix));
  }
  function toInt(_this__u8e3s4) {
    var tmp0_elvis_lhs = toIntOrNull(_this__u8e3s4);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      numberFormatError(_this__u8e3s4);
    } else {
      tmp = tmp0_elvis_lhs;
    }
    return tmp;
  }
  function digitOf(char, radix) {
    // Inline function 'kotlin.let' call
    var it = Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(48)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(57)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(48)) : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(90)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(97)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(122)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(97)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(128)) < 0 ? -1 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65313)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65338)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65313)) + 10 | 0 : Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65345)) >= 0 && Char__compareTo_impl_ypi4mb(char, _Char___init__impl__6a9atx(65370)) <= 0 ? Char__minus_impl_a2frrh(char, _Char___init__impl__6a9atx(65345)) + 10 | 0 : digitToIntImpl(char);
    return it >= radix ? -1 : it;
  }
  function Companion_4() {
    Companion_instance_4 = this;
    this.x6_1 = new RegExp('[\\\\^$*+?.()|[\\]{}]', 'g');
    this.y6_1 = new RegExp('[\\\\$]', 'g');
    this.z6_1 = new RegExp('\\$', 'g');
  }
  protoOf(Companion_4).a7 = function (literal) {
    // Inline function 'kotlin.text.nativeReplace' call
    var pattern = this.x6_1;
    // Inline function 'kotlin.js.asDynamic' call
    return literal.replace(pattern, '\\$&');
  };
  protoOf(Companion_4).b7 = function (literal) {
    // Inline function 'kotlin.text.nativeReplace' call
    var pattern = this.z6_1;
    // Inline function 'kotlin.js.asDynamic' call
    return literal.replace(pattern, '$$$$');
  };
  var Companion_instance_4;
  function Companion_getInstance_4() {
    if (Companion_instance_4 == null)
      new Companion_4();
    return Companion_instance_4;
  }
  var STRING_CASE_INSENSITIVE_ORDER;
  function substring(_this__u8e3s4, startIndex, endIndex) {
    _init_properties_stringJs_kt__bg7zye();
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.substring(startIndex, endIndex);
  }
  function substring_0(_this__u8e3s4, startIndex) {
    _init_properties_stringJs_kt__bg7zye();
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.substring(startIndex);
  }
  function compareTo_1(_this__u8e3s4, other, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    _init_properties_stringJs_kt__bg7zye();
    if (ignoreCase) {
      var n1 = _this__u8e3s4.length;
      var n2 = other.length;
      // Inline function 'kotlin.comparisons.minOf' call
      var min = Math.min(n1, n2);
      if (min === 0)
        return n1 - n2 | 0;
      var inductionVariable = 0;
      if (inductionVariable < min)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var thisChar = charCodeAt(_this__u8e3s4, index);
          var otherChar = charCodeAt(other, index);
          if (!(thisChar === otherChar)) {
            thisChar = uppercaseChar(thisChar);
            otherChar = uppercaseChar(otherChar);
            if (!(thisChar === otherChar)) {
              // Inline function 'kotlin.text.lowercaseChar' call
              // Inline function 'kotlin.text.lowercase' call
              var this_0 = thisChar;
              // Inline function 'kotlin.js.asDynamic' call
              // Inline function 'kotlin.js.unsafeCast' call
              var tmp$ret$2 = toString(this_0).toLowerCase();
              thisChar = charCodeAt(tmp$ret$2, 0);
              // Inline function 'kotlin.text.lowercaseChar' call
              // Inline function 'kotlin.text.lowercase' call
              var this_1 = otherChar;
              // Inline function 'kotlin.js.asDynamic' call
              // Inline function 'kotlin.js.unsafeCast' call
              var tmp$ret$6 = toString(this_1).toLowerCase();
              otherChar = charCodeAt(tmp$ret$6, 0);
              if (!(thisChar === otherChar)) {
                return Char__compareTo_impl_ypi4mb(thisChar, otherChar);
              }
            }
          }
        }
         while (inductionVariable < min);
      return n1 - n2 | 0;
    } else {
      return compareTo_0(_this__u8e3s4, other);
    }
  }
  function sam$kotlin_Comparator$0(function_0) {
    this.c7_1 = function_0;
  }
  protoOf(sam$kotlin_Comparator$0).d7 = function (a, b) {
    return this.c7_1(a, b);
  };
  protoOf(sam$kotlin_Comparator$0).compare = function (a, b) {
    return this.d7(a, b);
  };
  protoOf(sam$kotlin_Comparator$0).a2 = function () {
    return this.c7_1;
  };
  protoOf(sam$kotlin_Comparator$0).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, Comparator) : false) {
      var tmp_0;
      if (!(other == null) ? isInterface(other, FunctionAdapter) : false) {
        tmp_0 = equals(this.a2(), other.a2());
      } else {
        tmp_0 = false;
      }
      tmp = tmp_0;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(sam$kotlin_Comparator$0).hashCode = function () {
    return hashCode_0(this.a2());
  };
  function STRING_CASE_INSENSITIVE_ORDER$lambda(a, b) {
    _init_properties_stringJs_kt__bg7zye();
    return compareTo_1(a, b, true);
  }
  var properties_initialized_stringJs_kt_nta8o4;
  function _init_properties_stringJs_kt__bg7zye() {
    if (!properties_initialized_stringJs_kt_nta8o4) {
      properties_initialized_stringJs_kt_nta8o4 = true;
      var tmp = STRING_CASE_INSENSITIVE_ORDER$lambda;
      STRING_CASE_INSENSITIVE_ORDER = new sam$kotlin_Comparator$0(tmp);
    }
  }
  function replace(_this__u8e3s4, oldValue, newValue, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp2 = new RegExp(Companion_getInstance_4().a7(oldValue), ignoreCase ? 'gui' : 'gu');
    // Inline function 'kotlin.text.nativeReplace' call
    var replacement = Companion_getInstance_4().b7(newValue);
    // Inline function 'kotlin.js.asDynamic' call
    return _this__u8e3s4.replace(tmp2, replacement);
  }
  function repeat(_this__u8e3s4, n) {
    // Inline function 'kotlin.require' call
    if (!(n >= 0)) {
      var message = "Count 'n' must be non-negative, but was " + n + '.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    var tmp;
    switch (n) {
      case 0:
        tmp = '';
        break;
      case 1:
        tmp = toString_1(_this__u8e3s4);
        break;
      default:
        var result = '';
        // Inline function 'kotlin.text.isEmpty' call

        if (!(charSequenceLength(_this__u8e3s4) === 0)) {
          var s = toString_1(_this__u8e3s4);
          var count = n;
          $l$loop: while (true) {
            if ((count & 1) === 1) {
              result = result + s;
            }
            count = count >>> 1 | 0;
            if (count === 0) {
              break $l$loop;
            }
            s = s + s;
          }
        }

        return result;
    }
    return tmp;
  }
  function regionMatches(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    return regionMatchesImpl(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase);
  }
  var static_init_called;
  function static_init() {
    if (static_init_called)
      return Unit_instance;
    static_init_called = true;
    DurationUnit_NANOSECONDS_instance = new DurationUnit('NANOSECONDS', 0, 1.0);
    DurationUnit_MICROSECONDS_instance = new DurationUnit('MICROSECONDS', 1, 1000.0);
    DurationUnit_MILLISECONDS_instance = new DurationUnit('MILLISECONDS', 2, 1000000.0);
    DurationUnit_SECONDS_instance = new DurationUnit('SECONDS', 3, 1.0E9);
    DurationUnit_MINUTES_instance = new DurationUnit('MINUTES', 4, 6.0E10);
    DurationUnit_HOURS_instance = new DurationUnit('HOURS', 5, 3.6E12);
    DurationUnit_DAYS_instance = new DurationUnit('DAYS', 6, 8.64E13);
  }
  var DurationUnit_NANOSECONDS_instance;
  var DurationUnit_MICROSECONDS_instance;
  var DurationUnit_MILLISECONDS_instance;
  var DurationUnit_SECONDS_instance;
  var DurationUnit_MINUTES_instance;
  var DurationUnit_HOURS_instance;
  var DurationUnit_DAYS_instance;
  function DurationUnit(name, ordinal, scale) {
    Enum.call(this, name, ordinal);
    this.g7_1 = scale;
  }
  function convertDurationUnit(value, sourceUnit, targetUnit) {
    var sourceCompareTarget = compareTo_0(sourceUnit.g7_1, targetUnit.g7_1);
    return sourceCompareTarget > 0 ? value * (sourceUnit.g7_1 / targetUnit.g7_1) : sourceCompareTarget < 0 ? value / (targetUnit.g7_1 / sourceUnit.g7_1) : value;
  }
  function convertDurationUnit_0(value, sourceUnit, targetUnit) {
    var sourceCompareTarget = compareTo_0(sourceUnit.g7_1, targetUnit.g7_1);
    var tmp;
    if (sourceCompareTarget > 0) {
      var scale = numberToLong(sourceUnit.g7_1 / targetUnit.g7_1);
      var result = multiply(value, scale);
      tmp = equalsLong(divide(result, scale), value) ? result : compare(value, new Long(0, 0)) > 0 ? new Long(-1, 2147483647) : new Long(0, -2147483648);
    } else if (sourceCompareTarget < 0) {
      tmp = divide(value, numberToLong(targetUnit.g7_1 / sourceUnit.g7_1));
    } else {
      tmp = value;
    }
    return tmp;
  }
  function DurationUnit_NANOSECONDS_getInstance() {
    static_init();
    return DurationUnit_NANOSECONDS_instance;
  }
  function DurationUnit_MICROSECONDS_getInstance() {
    static_init();
    return DurationUnit_MICROSECONDS_instance;
  }
  function DurationUnit_MILLISECONDS_getInstance() {
    static_init();
    return DurationUnit_MILLISECONDS_instance;
  }
  function DurationUnit_SECONDS_getInstance() {
    static_init();
    return DurationUnit_SECONDS_instance;
  }
  function DurationUnit_MINUTES_getInstance() {
    static_init();
    return DurationUnit_MINUTES_instance;
  }
  function DurationUnit_HOURS_getInstance() {
    static_init();
    return DurationUnit_HOURS_instance;
  }
  function DurationUnit_DAYS_getInstance() {
    static_init();
    return DurationUnit_DAYS_instance;
  }
  function MonotonicTimeSource() {
    MonotonicTimeSource_instance = this;
    var tmp = this;
    // Inline function 'kotlin.run' call
    var isNode = typeof process !== 'undefined' && process.versions && !!process.versions.node;
    var tmp_0;
    if (isNode) {
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp$ret$2 = process;
      tmp_0 = new HrTimeSource(tmp$ret$2);
    } else {
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp0_safe_receiver = typeof self !== 'undefined' ? self : globalThis;
      var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.performance;
      var tmp_1;
      if (tmp1_safe_receiver == null) {
        tmp_1 = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp_1 = new PerformanceTimeSource(tmp1_safe_receiver);
      }
      var tmp2_elvis_lhs = tmp_1;
      tmp_0 = tmp2_elvis_lhs == null ? DateNowTimeSource_instance : tmp2_elvis_lhs;
    }
    tmp.h7_1 = tmp_0;
  }
  protoOf(MonotonicTimeSource).i7 = function () {
    return this.h7_1.i7();
  };
  protoOf(MonotonicTimeSource).j7 = function () {
    return new ValueTimeMark(this.i7());
  };
  protoOf(MonotonicTimeSource).k7 = function (timeMark) {
    return this.h7_1.k7(timeMark);
  };
  protoOf(MonotonicTimeSource).l7 = function (one, another) {
    return this.h7_1.l7(one, another);
  };
  var MonotonicTimeSource_instance;
  function MonotonicTimeSource_getInstance() {
    if (MonotonicTimeSource_instance == null)
      new MonotonicTimeSource();
    return MonotonicTimeSource_instance;
  }
  function Reading(components) {
    this.m7_1 = components;
  }
  protoOf(Reading).equals = function (other) {
    var tmp;
    if (other instanceof Reading) {
      tmp = contentEquals(this.m7_1, other.m7_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(Reading).hashCode = function () {
    return contentHashCode(this.m7_1);
  };
  protoOf(Reading).toString = function () {
    return contentToString(this.m7_1);
  };
  function HrTimeSource(process) {
    this.n7_1 = process;
  }
  protoOf(HrTimeSource).i7 = function () {
    return _ValueTimeMark___init__impl__uyfl2m(new Reading(this.n7_1.hrtime()));
  };
  protoOf(HrTimeSource).j7 = function () {
    return new ValueTimeMark(this.i7());
  };
  protoOf(HrTimeSource).k7 = function (timeMark) {
    var tmp = _ValueTimeMark___get_reading__impl__5qz8rd(timeMark);
    // Inline function 'kotlin.let' call
    var destruct = this.n7_1.hrtime((tmp instanceof Reading ? tmp : THROW_CCE()).m7_1);
    // Inline function 'kotlin.collections.component1' call
    var seconds = destruct[0];
    // Inline function 'kotlin.collections.component2' call
    var nanos = destruct[1];
    return Duration__plus_impl_yu9v8f(toDuration(seconds, DurationUnit_SECONDS_getInstance()), toDuration(nanos, DurationUnit_NANOSECONDS_getInstance()));
  };
  protoOf(HrTimeSource).l7 = function (one, another) {
    var tmp = _ValueTimeMark___get_reading__impl__5qz8rd(one);
    var _destruct__k2r9zo = tmp instanceof Reading ? tmp : THROW_CCE();
    // Inline function 'kotlin.time.Reading.component1' call
    // Inline function 'kotlin.collections.component1' call
    var s1 = _destruct__k2r9zo.m7_1[0];
    // Inline function 'kotlin.time.Reading.component2' call
    // Inline function 'kotlin.collections.component2' call
    var n1 = _destruct__k2r9zo.m7_1[1];
    var tmp_0 = _ValueTimeMark___get_reading__impl__5qz8rd(another);
    var _destruct__k2r9zo_0 = tmp_0 instanceof Reading ? tmp_0 : THROW_CCE();
    // Inline function 'kotlin.time.Reading.component1' call
    // Inline function 'kotlin.collections.component1' call
    var s2 = _destruct__k2r9zo_0.m7_1[0];
    // Inline function 'kotlin.time.Reading.component2' call
    // Inline function 'kotlin.collections.component2' call
    var n2 = _destruct__k2r9zo_0.m7_1[1];
    return Duration__plus_impl_yu9v8f(s1 === s2 && n1 === n2 ? Companion_getInstance_12().p7_1 : toDuration(s1 - s2, DurationUnit_SECONDS_getInstance()), toDuration(n1 - n2, DurationUnit_NANOSECONDS_getInstance()));
  };
  protoOf(HrTimeSource).toString = function () {
    return 'TimeSource(process.hrtime())';
  };
  function read($this) {
    return $this.u7_1.now();
  }
  function PerformanceTimeSource(performance) {
    this.u7_1 = performance;
  }
  protoOf(PerformanceTimeSource).i7 = function () {
    return _ValueTimeMark___init__impl__uyfl2m(read(this));
  };
  protoOf(PerformanceTimeSource).j7 = function () {
    return new ValueTimeMark(this.i7());
  };
  protoOf(PerformanceTimeSource).k7 = function (timeMark) {
    Companion_getInstance_12();
    var tmp = read(this);
    var tmp_0 = _ValueTimeMark___get_reading__impl__5qz8rd(timeMark);
    // Inline function 'kotlin.time.Companion.milliseconds' call
    var this_0 = tmp - (typeof tmp_0 === 'number' ? tmp_0 : THROW_CCE());
    return toDuration(this_0, DurationUnit_MILLISECONDS_getInstance());
  };
  protoOf(PerformanceTimeSource).l7 = function (one, another) {
    var tmp = _ValueTimeMark___get_reading__impl__5qz8rd(one);
    var ms1 = typeof tmp === 'number' ? tmp : THROW_CCE();
    var tmp_0 = _ValueTimeMark___get_reading__impl__5qz8rd(another);
    var ms2 = typeof tmp_0 === 'number' ? tmp_0 : THROW_CCE();
    var tmp_1;
    if (ms1 === ms2) {
      tmp_1 = Companion_getInstance_12().p7_1;
    } else {
      Companion_getInstance_12();
      // Inline function 'kotlin.time.Companion.milliseconds' call
      var this_0 = ms1 - ms2;
      tmp_1 = toDuration(this_0, DurationUnit_MILLISECONDS_getInstance());
    }
    return tmp_1;
  };
  protoOf(PerformanceTimeSource).toString = function () {
    return 'TimeSource(self.performance.now())';
  };
  function read_0($this) {
    return Date.now();
  }
  function DateNowTimeSource() {
  }
  protoOf(DateNowTimeSource).i7 = function () {
    return _ValueTimeMark___init__impl__uyfl2m(read_0(this));
  };
  protoOf(DateNowTimeSource).j7 = function () {
    return new ValueTimeMark(this.i7());
  };
  protoOf(DateNowTimeSource).k7 = function (timeMark) {
    Companion_getInstance_12();
    var tmp = read_0(this);
    var tmp_0 = _ValueTimeMark___get_reading__impl__5qz8rd(timeMark);
    // Inline function 'kotlin.time.Companion.milliseconds' call
    var this_0 = tmp - (typeof tmp_0 === 'number' ? tmp_0 : THROW_CCE());
    return toDuration(this_0, DurationUnit_MILLISECONDS_getInstance());
  };
  protoOf(DateNowTimeSource).l7 = function (one, another) {
    var tmp = _ValueTimeMark___get_reading__impl__5qz8rd(one);
    var ms1 = typeof tmp === 'number' ? tmp : THROW_CCE();
    var tmp_0 = _ValueTimeMark___get_reading__impl__5qz8rd(another);
    var ms2 = typeof tmp_0 === 'number' ? tmp_0 : THROW_CCE();
    var tmp_1;
    if (ms1 === ms2) {
      tmp_1 = Companion_getInstance_12().p7_1;
    } else {
      Companion_getInstance_12();
      // Inline function 'kotlin.time.Companion.milliseconds' call
      var this_0 = ms1 - ms2;
      tmp_1 = toDuration(this_0, DurationUnit_MILLISECONDS_getInstance());
    }
    return tmp_1;
  };
  protoOf(DateNowTimeSource).toString = function () {
    return 'TimeSource(Date.now())';
  };
  var DateNowTimeSource_instance;
  function DateNowTimeSource_getInstance() {
    return DateNowTimeSource_instance;
  }
  function AbstractCollection$toString$lambda(this$0) {
    return function (it) {
      return it === this$0 ? '(this Collection)' : toString_0(it);
    };
  }
  function AbstractCollection() {
  }
  protoOf(AbstractCollection).h1 = function (element) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp;
      if (isInterface(this, Collection)) {
        tmp = this.p();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s = this.f();
      while (_iterator__ex2g4s.g()) {
        var element_0 = _iterator__ex2g4s.h();
        if (equals(element_0, element)) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractCollection).i1 = function (elements) {
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(elements, Collection)) {
        tmp = elements.p();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = elements.f();
      while (_iterator__ex2g4s.g()) {
        var element = _iterator__ex2g4s.h();
        if (!this.h1(element)) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractCollection).p = function () {
    return this.i() === 0;
  };
  protoOf(AbstractCollection).toString = function () {
    return joinToString_0(this, ', ', '[', ']', VOID, VOID, AbstractCollection$toString$lambda(this));
  };
  protoOf(AbstractCollection).toArray = function () {
    return collectionToArray(this);
  };
  function IteratorImpl_0($outer) {
    this.w7_1 = $outer;
    this.v7_1 = 0;
  }
  protoOf(IteratorImpl_0).g = function () {
    return this.v7_1 < this.w7_1.i();
  };
  protoOf(IteratorImpl_0).h = function () {
    if (!this.g())
      throw NoSuchElementException_init_$Create$();
    var _unary__edvuaz = this.v7_1;
    this.v7_1 = _unary__edvuaz + 1 | 0;
    return this.w7_1.n(_unary__edvuaz);
  };
  function ListIteratorImpl_0($outer, index) {
    this.z7_1 = $outer;
    IteratorImpl_0.call(this, $outer);
    Companion_instance_5.y2(index, this.z7_1.i());
    this.v7_1 = index;
  }
  function Companion_5() {
    this.i2_1 = 2147483639;
  }
  protoOf(Companion_5).p3 = function (index, size) {
    if (index < 0 || index >= size) {
      throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
    }
  };
  protoOf(Companion_5).y2 = function (index, size) {
    if (index < 0 || index > size) {
      throw IndexOutOfBoundsException_init_$Create$_0('index: ' + index + ', size: ' + size);
    }
  };
  protoOf(Companion_5).j2 = function (fromIndex, toIndex, size) {
    if (fromIndex < 0 || toIndex > size) {
      throw IndexOutOfBoundsException_init_$Create$_0('fromIndex: ' + fromIndex + ', toIndex: ' + toIndex + ', size: ' + size);
    }
    if (fromIndex > toIndex) {
      throw IllegalArgumentException_init_$Create$_0('fromIndex: ' + fromIndex + ' > toIndex: ' + toIndex);
    }
  };
  protoOf(Companion_5).w6 = function (startIndex, endIndex, size) {
    if (startIndex < 0 || endIndex > size) {
      throw IndexOutOfBoundsException_init_$Create$_0('startIndex: ' + startIndex + ', endIndex: ' + endIndex + ', size: ' + size);
    }
    if (startIndex > endIndex) {
      throw IllegalArgumentException_init_$Create$_0('startIndex: ' + startIndex + ' > endIndex: ' + endIndex);
    }
  };
  protoOf(Companion_5).g5 = function (oldCapacity, minCapacity) {
    var newCapacity = oldCapacity + (oldCapacity >> 1) | 0;
    if ((newCapacity - minCapacity | 0) < 0)
      newCapacity = minCapacity;
    if ((newCapacity - 2147483639 | 0) > 0)
      newCapacity = minCapacity > 2147483639 ? 2147483647 : 2147483639;
    return newCapacity;
  };
  protoOf(Companion_5).b3 = function (c) {
    var hashCode = 1;
    var _iterator__ex2g4s = c.f();
    while (_iterator__ex2g4s.g()) {
      var e = _iterator__ex2g4s.h();
      var tmp = imul(31, hashCode);
      var tmp1_elvis_lhs = e == null ? null : hashCode_0(e);
      hashCode = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    return hashCode;
  };
  protoOf(Companion_5).a3 = function (c, other) {
    if (!(c.i() === other.i()))
      return false;
    var otherIterator = other.f();
    var _iterator__ex2g4s = c.f();
    while (_iterator__ex2g4s.g()) {
      var elem = _iterator__ex2g4s.h();
      var elemOther = otherIterator.h();
      if (!equals(elem, elemOther)) {
        return false;
      }
    }
    return true;
  };
  var Companion_instance_5;
  function Companion_getInstance_5() {
    return Companion_instance_5;
  }
  function AbstractList() {
    AbstractCollection.call(this);
  }
  protoOf(AbstractList).f = function () {
    return new IteratorImpl_0(this);
  };
  protoOf(AbstractList).j1 = function (element) {
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.indexOfFirst' call
      var index = 0;
      var _iterator__ex2g4s = this.f();
      while (_iterator__ex2g4s.g()) {
        var item = _iterator__ex2g4s.h();
        if (equals(item, element)) {
          tmp$ret$0 = index;
          break $l$block;
        }
        index = index + 1 | 0;
      }
      tmp$ret$0 = -1;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractList).o = function (index) {
    return new ListIteratorImpl_0(this, index);
  };
  protoOf(AbstractList).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtList) : false))
      return false;
    return Companion_instance_5.a3(this, other);
  };
  protoOf(AbstractList).hashCode = function () {
    return Companion_instance_5.b3(this);
  };
  function toString_3($this, entry) {
    return toString_4($this, entry.k1()) + '=' + toString_4($this, entry.l1());
  }
  function toString_4($this, o) {
    return o === $this ? '(this Map)' : toString_0(o);
  }
  function implFindEntry($this, key) {
    var tmp0 = $this.p1();
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.f();
      while (_iterator__ex2g4s.g()) {
        var element = _iterator__ex2g4s.h();
        if (equals(element.k1(), key)) {
          tmp$ret$0 = element;
          break $l$block;
        }
      }
      tmp$ret$0 = null;
    }
    return tmp$ret$0;
  }
  function Companion_6() {
  }
  var Companion_instance_6;
  function Companion_getInstance_6() {
    return Companion_instance_6;
  }
  function AbstractMap$toString$lambda(this$0) {
    return function (it) {
      return toString_3(this$0, it);
    };
  }
  function AbstractMap() {
    this.j3_1 = null;
    this.k3_1 = null;
  }
  protoOf(AbstractMap).m1 = function (key) {
    return !(implFindEntry(this, key) == null);
  };
  protoOf(AbstractMap).n1 = function (value) {
    var tmp0 = this.p1();
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.any' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.p();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = false;
        break $l$block_0;
      }
      var _iterator__ex2g4s = tmp0.f();
      while (_iterator__ex2g4s.g()) {
        var element = _iterator__ex2g4s.h();
        if (equals(element.l1(), value)) {
          tmp$ret$0 = true;
          break $l$block_0;
        }
      }
      tmp$ret$0 = false;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractMap).l3 = function (entry) {
    if (!(!(entry == null) ? isInterface(entry, Entry) : false))
      return false;
    var key = entry.k1();
    var value = entry.l1();
    // Inline function 'kotlin.collections.get' call
    var ourValue = (isInterface(this, KtMap) ? this : THROW_CCE()).o1(key);
    if (!equals(value, ourValue)) {
      return false;
    }
    var tmp;
    if (ourValue == null) {
      // Inline function 'kotlin.collections.containsKey' call
      tmp = !(isInterface(this, KtMap) ? this : THROW_CCE()).m1(key);
    } else {
      tmp = false;
    }
    if (tmp) {
      return false;
    }
    return true;
  };
  protoOf(AbstractMap).equals = function (other) {
    if (other === this)
      return true;
    if (!(!(other == null) ? isInterface(other, KtMap) : false))
      return false;
    if (!(this.i() === other.i()))
      return false;
    var tmp0 = other.p1();
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.all' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.p();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$0 = true;
        break $l$block_0;
      }
      var _iterator__ex2g4s = tmp0.f();
      while (_iterator__ex2g4s.g()) {
        var element = _iterator__ex2g4s.h();
        if (!this.l3(element)) {
          tmp$ret$0 = false;
          break $l$block_0;
        }
      }
      tmp$ret$0 = true;
    }
    return tmp$ret$0;
  };
  protoOf(AbstractMap).o1 = function (key) {
    var tmp0_safe_receiver = implFindEntry(this, key);
    return tmp0_safe_receiver == null ? null : tmp0_safe_receiver.l1();
  };
  protoOf(AbstractMap).hashCode = function () {
    return hashCode_0(this.p1());
  };
  protoOf(AbstractMap).p = function () {
    return this.i() === 0;
  };
  protoOf(AbstractMap).i = function () {
    return this.p1().i();
  };
  protoOf(AbstractMap).toString = function () {
    var tmp = this.p1();
    return joinToString_0(tmp, ', ', '{', '}', VOID, VOID, AbstractMap$toString$lambda(this));
  };
  function Companion_7() {
  }
  protoOf(Companion_7).n3 = function (c) {
    var hashCode = 0;
    var _iterator__ex2g4s = c.f();
    while (_iterator__ex2g4s.g()) {
      var element = _iterator__ex2g4s.h();
      var tmp = hashCode;
      var tmp1_elvis_lhs = element == null ? null : hashCode_0(element);
      hashCode = tmp + (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs) | 0;
    }
    return hashCode;
  };
  protoOf(Companion_7).m3 = function (c, other) {
    if (!(c.i() === other.i()))
      return false;
    return c.i1(other);
  };
  var Companion_instance_7;
  function Companion_getInstance_7() {
    return Companion_instance_7;
  }
  function ArrayDeque_init_$Init$($this) {
    AbstractMutableList.call($this);
    ArrayDeque.call($this);
    $this.c8_1 = Companion_getInstance_8().e8_1;
    return $this;
  }
  function ArrayDeque_init_$Create$() {
    return ArrayDeque_init_$Init$(objectCreate(protoOf(ArrayDeque)));
  }
  function ensureCapacity_0($this, minCapacity) {
    if (minCapacity < 0)
      throw IllegalStateException_init_$Create$_0('Deque is too big.');
    if (minCapacity <= $this.c8_1.length)
      return Unit_instance;
    if ($this.c8_1 === Companion_getInstance_8().e8_1) {
      var tmp = $this;
      // Inline function 'kotlin.arrayOfNulls' call
      var size = coerceAtLeast(minCapacity, 10);
      tmp.c8_1 = Array(size);
      return Unit_instance;
    }
    var newCapacity = Companion_instance_5.g5($this.c8_1.length, minCapacity);
    copyElements($this, newCapacity);
  }
  function copyElements($this, newCapacity) {
    // Inline function 'kotlin.arrayOfNulls' call
    var newElements = Array(newCapacity);
    var tmp0 = $this.c8_1;
    var tmp6 = $this.b8_1;
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex = $this.c8_1.length;
    arrayCopy(tmp0, newElements, 0, tmp6, endIndex);
    var tmp0_0 = $this.c8_1;
    var tmp4 = $this.c8_1.length - $this.b8_1 | 0;
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex_0 = $this.b8_1;
    arrayCopy(tmp0_0, newElements, tmp4, 0, endIndex_0);
    $this.b8_1 = 0;
    $this.c8_1 = newElements;
  }
  function positiveMod($this, index) {
    return index >= $this.c8_1.length ? index - $this.c8_1.length | 0 : index;
  }
  function incremented($this, index) {
    return index === get_lastIndex($this.c8_1) ? 0 : index + 1 | 0;
  }
  function decremented($this, index) {
    return index === 0 ? get_lastIndex($this.c8_1) : index - 1 | 0;
  }
  function copyCollectionElements($this, internalIndex, elements) {
    var iterator = elements.f();
    var inductionVariable = internalIndex;
    var last = $this.c8_1.length;
    if (inductionVariable < last)
      $l$loop: do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!iterator.g())
          break $l$loop;
        $this.c8_1[index] = iterator.h();
      }
       while (inductionVariable < last);
    var inductionVariable_0 = 0;
    var last_0 = $this.b8_1;
    if (inductionVariable_0 < last_0)
      $l$loop_0: do {
        var index_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        if (!iterator.g())
          break $l$loop_0;
        $this.c8_1[index_0] = iterator.h();
      }
       while (inductionVariable_0 < last_0);
    $this.d8_1 = $this.d8_1 + elements.i() | 0;
  }
  function nullifyNonEmpty($this, internalFromIndex, internalToIndex) {
    if (internalFromIndex < internalToIndex) {
      fill_0($this.c8_1, null, internalFromIndex, internalToIndex);
    } else {
      fill_0($this.c8_1, null, internalFromIndex, $this.c8_1.length);
      fill_0($this.c8_1, null, 0, internalToIndex);
    }
  }
  function registerModification_0($this) {
    $this.s2_1 = $this.s2_1 + 1 | 0;
  }
  function Companion_8() {
    Companion_instance_8 = this;
    var tmp = this;
    // Inline function 'kotlin.emptyArray' call
    tmp.e8_1 = [];
    this.f8_1 = 10;
  }
  var Companion_instance_8;
  function Companion_getInstance_8() {
    if (Companion_instance_8 == null)
      new Companion_8();
    return Companion_instance_8;
  }
  protoOf(ArrayDeque).i = function () {
    return this.d8_1;
  };
  protoOf(ArrayDeque).p = function () {
    return this.d8_1 === 0;
  };
  protoOf(ArrayDeque).g8 = function () {
    var tmp;
    if (this.p()) {
      tmp = null;
    } else {
      // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
      var index = get_lastIndex_0(this);
      // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
      var internalIndex = positiveMod(this, this.b8_1 + index | 0);
      tmp = this.c8_1[internalIndex];
    }
    return tmp;
  };
  protoOf(ArrayDeque).h8 = function (element) {
    registerModification_0(this);
    ensureCapacity_0(this, this.d8_1 + 1 | 0);
    this.b8_1 = decremented(this, this.b8_1);
    this.c8_1[this.b8_1] = element;
    this.d8_1 = this.d8_1 + 1 | 0;
  };
  protoOf(ArrayDeque).i8 = function (element) {
    registerModification_0(this);
    ensureCapacity_0(this, this.d8_1 + 1 | 0);
    var tmp = this.c8_1;
    // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
    var index = this.d8_1;
    tmp[positiveMod(this, this.b8_1 + index | 0)] = element;
    this.d8_1 = this.d8_1 + 1 | 0;
  };
  protoOf(ArrayDeque).j8 = function () {
    if (this.p())
      throw NoSuchElementException_init_$Create$_0('ArrayDeque is empty.');
    registerModification_0(this);
    // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
    var internalIndex = this.b8_1;
    var element = this.c8_1[internalIndex];
    this.c8_1[this.b8_1] = null;
    this.b8_1 = incremented(this, this.b8_1);
    this.d8_1 = this.d8_1 - 1 | 0;
    return element;
  };
  protoOf(ArrayDeque).k8 = function () {
    if (this.p())
      throw NoSuchElementException_init_$Create$_0('ArrayDeque is empty.');
    registerModification_0(this);
    // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
    var index = get_lastIndex_0(this);
    var internalLastIndex = positiveMod(this, this.b8_1 + index | 0);
    // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
    var element = this.c8_1[internalLastIndex];
    this.c8_1[internalLastIndex] = null;
    this.d8_1 = this.d8_1 - 1 | 0;
    return element;
  };
  protoOf(ArrayDeque).e = function (element) {
    this.i8(element);
    return true;
  };
  protoOf(ArrayDeque).z2 = function (index, element) {
    Companion_instance_5.y2(index, this.d8_1);
    if (index === this.d8_1) {
      this.i8(element);
      return Unit_instance;
    } else if (index === 0) {
      this.h8(element);
      return Unit_instance;
    }
    registerModification_0(this);
    ensureCapacity_0(this, this.d8_1 + 1 | 0);
    // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
    var internalIndex = positiveMod(this, this.b8_1 + index | 0);
    if (index < (this.d8_1 + 1 | 0) >> 1) {
      var decrementedInternalIndex = decremented(this, internalIndex);
      var decrementedHead = decremented(this, this.b8_1);
      if (decrementedInternalIndex >= this.b8_1) {
        this.c8_1[decrementedHead] = this.c8_1[this.b8_1];
        var tmp0 = this.c8_1;
        var tmp2 = this.c8_1;
        var tmp4 = this.b8_1;
        var tmp6 = this.b8_1 + 1 | 0;
        // Inline function 'kotlin.collections.copyInto' call
        var endIndex = decrementedInternalIndex + 1 | 0;
        arrayCopy(tmp0, tmp2, tmp4, tmp6, endIndex);
      } else {
        var tmp0_0 = this.c8_1;
        var tmp2_0 = this.c8_1;
        var tmp4_0 = this.b8_1 - 1 | 0;
        var tmp6_0 = this.b8_1;
        // Inline function 'kotlin.collections.copyInto' call
        var endIndex_0 = this.c8_1.length;
        arrayCopy(tmp0_0, tmp2_0, tmp4_0, tmp6_0, endIndex_0);
        this.c8_1[this.c8_1.length - 1 | 0] = this.c8_1[0];
        var tmp0_1 = this.c8_1;
        var tmp2_1 = this.c8_1;
        // Inline function 'kotlin.collections.copyInto' call
        var endIndex_1 = decrementedInternalIndex + 1 | 0;
        arrayCopy(tmp0_1, tmp2_1, 0, 1, endIndex_1);
      }
      this.c8_1[decrementedInternalIndex] = element;
      this.b8_1 = decrementedHead;
    } else {
      // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
      var index_0 = this.d8_1;
      var tail = positiveMod(this, this.b8_1 + index_0 | 0);
      if (internalIndex < tail) {
        var tmp0_2 = this.c8_1;
        var tmp2_2 = this.c8_1;
        // Inline function 'kotlin.collections.copyInto' call
        var destinationOffset = internalIndex + 1 | 0;
        arrayCopy(tmp0_2, tmp2_2, destinationOffset, internalIndex, tail);
      } else {
        var tmp0_3 = this.c8_1;
        // Inline function 'kotlin.collections.copyInto' call
        var destination = this.c8_1;
        arrayCopy(tmp0_3, destination, 1, 0, tail);
        this.c8_1[0] = this.c8_1[this.c8_1.length - 1 | 0];
        var tmp0_4 = this.c8_1;
        var tmp2_3 = this.c8_1;
        var tmp4_1 = internalIndex + 1 | 0;
        // Inline function 'kotlin.collections.copyInto' call
        var endIndex_2 = this.c8_1.length - 1 | 0;
        arrayCopy(tmp0_4, tmp2_3, tmp4_1, internalIndex, endIndex_2);
      }
      this.c8_1[internalIndex] = element;
    }
    this.d8_1 = this.d8_1 + 1 | 0;
  };
  protoOf(ArrayDeque).m = function (elements) {
    if (elements.p())
      return false;
    registerModification_0(this);
    ensureCapacity_0(this, this.d8_1 + elements.i() | 0);
    // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
    var index = this.d8_1;
    var tmp$ret$0 = positiveMod(this, this.b8_1 + index | 0);
    copyCollectionElements(this, tmp$ret$0, elements);
    return true;
  };
  protoOf(ArrayDeque).n = function (index) {
    Companion_instance_5.p3(index, this.d8_1);
    // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
    // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
    var internalIndex = positiveMod(this, this.b8_1 + index | 0);
    return this.c8_1[internalIndex];
  };
  protoOf(ArrayDeque).h1 = function (element) {
    return !(this.j1(element) === -1);
  };
  protoOf(ArrayDeque).j1 = function (element) {
    // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
    var index = this.d8_1;
    var tail = positiveMod(this, this.b8_1 + index | 0);
    if (this.b8_1 < tail) {
      var inductionVariable = this.b8_1;
      if (inductionVariable < tail)
        do {
          var index_0 = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (equals(element, this.c8_1[index_0]))
            return index_0 - this.b8_1 | 0;
        }
         while (inductionVariable < tail);
    } else {
      var tmp;
      // Inline function 'kotlin.collections.isNotEmpty' call
      if (!this.p()) {
        tmp = this.b8_1 >= tail;
      } else {
        tmp = false;
      }
      if (tmp) {
        var inductionVariable_0 = this.b8_1;
        var last = this.c8_1.length;
        if (inductionVariable_0 < last)
          do {
            var index_1 = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (equals(element, this.c8_1[index_1]))
              return index_1 - this.b8_1 | 0;
          }
           while (inductionVariable_0 < last);
        var inductionVariable_1 = 0;
        if (inductionVariable_1 < tail)
          do {
            var index_2 = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            if (equals(element, this.c8_1[index_2]))
              return (index_2 + this.c8_1.length | 0) - this.b8_1 | 0;
          }
           while (inductionVariable_1 < tail);
      }
    }
    return -1;
  };
  protoOf(ArrayDeque).t2 = function (index) {
    Companion_instance_5.p3(index, this.d8_1);
    if (index === get_lastIndex_0(this)) {
      return this.k8();
    } else if (index === 0) {
      return this.j8();
    }
    registerModification_0(this);
    // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
    var internalIndex = positiveMod(this, this.b8_1 + index | 0);
    // Inline function 'kotlin.collections.ArrayDeque.internalGet' call
    var element = this.c8_1[internalIndex];
    if (index < this.d8_1 >> 1) {
      if (internalIndex >= this.b8_1) {
        var tmp0 = this.c8_1;
        var tmp2 = this.c8_1;
        var tmp4 = this.b8_1 + 1 | 0;
        // Inline function 'kotlin.collections.copyInto' call
        var startIndex = this.b8_1;
        arrayCopy(tmp0, tmp2, tmp4, startIndex, internalIndex);
      } else {
        var tmp0_0 = this.c8_1;
        // Inline function 'kotlin.collections.copyInto' call
        var destination = this.c8_1;
        arrayCopy(tmp0_0, destination, 1, 0, internalIndex);
        this.c8_1[0] = this.c8_1[this.c8_1.length - 1 | 0];
        var tmp0_1 = this.c8_1;
        var tmp2_0 = this.c8_1;
        var tmp4_0 = this.b8_1 + 1 | 0;
        var tmp6 = this.b8_1;
        // Inline function 'kotlin.collections.copyInto' call
        var endIndex = this.c8_1.length - 1 | 0;
        arrayCopy(tmp0_1, tmp2_0, tmp4_0, tmp6, endIndex);
      }
      this.c8_1[this.b8_1] = null;
      this.b8_1 = incremented(this, this.b8_1);
    } else {
      // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
      var index_0 = get_lastIndex_0(this);
      var internalLastIndex = positiveMod(this, this.b8_1 + index_0 | 0);
      if (internalIndex <= internalLastIndex) {
        var tmp0_2 = this.c8_1;
        var tmp2_1 = this.c8_1;
        var tmp6_0 = internalIndex + 1 | 0;
        // Inline function 'kotlin.collections.copyInto' call
        var endIndex_0 = internalLastIndex + 1 | 0;
        arrayCopy(tmp0_2, tmp2_1, internalIndex, tmp6_0, endIndex_0);
      } else {
        var tmp0_3 = this.c8_1;
        var tmp2_2 = this.c8_1;
        var tmp6_1 = internalIndex + 1 | 0;
        // Inline function 'kotlin.collections.copyInto' call
        var endIndex_1 = this.c8_1.length;
        arrayCopy(tmp0_3, tmp2_2, internalIndex, tmp6_1, endIndex_1);
        this.c8_1[this.c8_1.length - 1 | 0] = this.c8_1[0];
        var tmp0_4 = this.c8_1;
        var tmp2_3 = this.c8_1;
        // Inline function 'kotlin.collections.copyInto' call
        var endIndex_2 = internalLastIndex + 1 | 0;
        arrayCopy(tmp0_4, tmp2_3, 0, 1, endIndex_2);
      }
      this.c8_1[internalLastIndex] = null;
    }
    this.d8_1 = this.d8_1 - 1 | 0;
    return element;
  };
  protoOf(ArrayDeque).o2 = function () {
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!this.p()) {
      registerModification_0(this);
      // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
      var index = this.d8_1;
      var tail = positiveMod(this, this.b8_1 + index | 0);
      nullifyNonEmpty(this, this.b8_1, tail);
    }
    this.b8_1 = 0;
    this.d8_1 = 0;
  };
  protoOf(ArrayDeque).l8 = function (array) {
    var tmp = array.length >= this.d8_1 ? array : arrayOfNulls(array, this.d8_1);
    var dest = isArray(tmp) ? tmp : THROW_CCE();
    // Inline function 'kotlin.collections.ArrayDeque.internalIndex' call
    var index = this.d8_1;
    var tail = positiveMod(this, this.b8_1 + index | 0);
    if (this.b8_1 < tail) {
      var tmp0 = this.c8_1;
      // Inline function 'kotlin.collections.copyInto' call
      var startIndex = this.b8_1;
      arrayCopy(tmp0, dest, 0, startIndex, tail);
    } else {
      // Inline function 'kotlin.collections.isNotEmpty' call
      if (!this.p()) {
        var tmp0_0 = this.c8_1;
        var tmp6 = this.b8_1;
        // Inline function 'kotlin.collections.copyInto' call
        var endIndex = this.c8_1.length;
        arrayCopy(tmp0_0, dest, 0, tmp6, endIndex);
        var tmp0_1 = this.c8_1;
        // Inline function 'kotlin.collections.copyInto' call
        var destinationOffset = this.c8_1.length - this.b8_1 | 0;
        arrayCopy(tmp0_1, dest, destinationOffset, 0, tail);
      }
    }
    var tmp_0 = terminateCollectionToArray(this.d8_1, dest);
    return isArray(tmp_0) ? tmp_0 : THROW_CCE();
  };
  protoOf(ArrayDeque).r3 = function () {
    // Inline function 'kotlin.arrayOfNulls' call
    var size = this.d8_1;
    var tmp$ret$0 = Array(size);
    return this.l8(tmp$ret$0);
  };
  protoOf(ArrayDeque).toArray = function () {
    return this.r3();
  };
  function ArrayDeque() {
    Companion_getInstance_8();
    this.b8_1 = 0;
    this.d8_1 = 0;
  }
  function get_lastIndex_0(_this__u8e3s4) {
    return _this__u8e3s4.i() - 1 | 0;
  }
  function throwIndexOverflow() {
    throw ArithmeticException_init_$Create$_0('Index overflow has happened.');
  }
  function collectionToArrayCommonImpl(collection) {
    if (collection.p()) {
      // Inline function 'kotlin.emptyArray' call
      return [];
    }
    // Inline function 'kotlin.arrayOfNulls' call
    var size = collection.i();
    var destination = Array(size);
    var iterator = collection.f();
    var index = 0;
    while (iterator.g()) {
      var _unary__edvuaz = index;
      index = _unary__edvuaz + 1 | 0;
      destination[_unary__edvuaz] = iterator.h();
    }
    return destination;
  }
  function listOf_0(elements) {
    return elements.length > 0 ? asList(elements) : emptyList();
  }
  function emptyList() {
    return EmptyList_getInstance();
  }
  function listOfNotNull(elements) {
    return filterNotNull(elements);
  }
  function listOfNotNull_0(element) {
    return !(element == null) ? listOf(element) : emptyList();
  }
  function EmptyList() {
    EmptyList_instance = this;
    this.m8_1 = new Long(-1478467534, -1720727600);
  }
  protoOf(EmptyList).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, KtList) : false) {
      tmp = other.p();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(EmptyList).hashCode = function () {
    return 1;
  };
  protoOf(EmptyList).toString = function () {
    return '[]';
  };
  protoOf(EmptyList).i = function () {
    return 0;
  };
  protoOf(EmptyList).p = function () {
    return true;
  };
  protoOf(EmptyList).n8 = function (element) {
    return false;
  };
  protoOf(EmptyList).h1 = function (element) {
    if (!false)
      return false;
    var tmp;
    if (false) {
      tmp = element;
    } else {
      tmp = THROW_CCE();
    }
    return this.n8(tmp);
  };
  protoOf(EmptyList).n = function (index) {
    throw IndexOutOfBoundsException_init_$Create$_0("Empty list doesn't contain element at index " + index + '.');
  };
  protoOf(EmptyList).o8 = function (element) {
    return -1;
  };
  protoOf(EmptyList).j1 = function (element) {
    if (!false)
      return -1;
    var tmp;
    if (false) {
      tmp = element;
    } else {
      tmp = THROW_CCE();
    }
    return this.o8(tmp);
  };
  protoOf(EmptyList).f = function () {
    return EmptyIterator_instance;
  };
  protoOf(EmptyList).o = function (index) {
    if (!(index === 0))
      throw IndexOutOfBoundsException_init_$Create$_0('Index: ' + index);
    return EmptyIterator_instance;
  };
  var EmptyList_instance;
  function EmptyList_getInstance() {
    if (EmptyList_instance == null)
      new EmptyList();
    return EmptyList_instance;
  }
  function EmptyIterator() {
  }
  protoOf(EmptyIterator).g = function () {
    return false;
  };
  protoOf(EmptyIterator).h = function () {
    throw NoSuchElementException_init_$Create$();
  };
  var EmptyIterator_instance;
  function EmptyIterator_getInstance() {
    return EmptyIterator_instance;
  }
  function optimizeReadOnlyList(_this__u8e3s4) {
    switch (_this__u8e3s4.i()) {
      case 0:
        return emptyList();
      case 1:
        return listOf(_this__u8e3s4.n(0));
      default:
        return _this__u8e3s4;
    }
  }
  function throwCountOverflow() {
    throw ArithmeticException_init_$Create$_0('Count overflow has happened.');
  }
  function collectionSizeOrDefault(_this__u8e3s4, default_0) {
    var tmp;
    if (isInterface(_this__u8e3s4, Collection)) {
      tmp = _this__u8e3s4.i();
    } else {
      tmp = default_0;
    }
    return tmp;
  }
  function getOrImplicitDefault(_this__u8e3s4, key) {
    if (isInterface(_this__u8e3s4, MapWithDefault))
      return _this__u8e3s4.p8(key);
    var tmp$ret$0;
    $l$block_0: {
      // Inline function 'kotlin.collections.getOrElseIfMissing' call
      var value = _this__u8e3s4.o1(key);
      if (value == null && !_this__u8e3s4.m1(key)) {
        throw NoSuchElementException_init_$Create$_0('Key ' + toString_0(key) + ' is missing in the map.');
      } else {
        tmp$ret$0 = value;
        break $l$block_0;
      }
    }
    return tmp$ret$0;
  }
  function MapWithDefault() {
  }
  function getValue(_this__u8e3s4, key) {
    return getOrImplicitDefault(_this__u8e3s4, key);
  }
  function addAll(_this__u8e3s4, elements) {
    if (isInterface(elements, Collection))
      return _this__u8e3s4.m(elements);
    else {
      var result = false;
      var _iterator__ex2g4s = elements.f();
      while (_iterator__ex2g4s.g()) {
        var item = _iterator__ex2g4s.h();
        if (_this__u8e3s4.e(item))
          result = true;
      }
      return result;
    }
  }
  function addAll_0(_this__u8e3s4, elements) {
    return _this__u8e3s4.m(asList(elements));
  }
  function IntIterator() {
  }
  protoOf(IntIterator).h = function () {
    return this.q8();
  };
  function TransformingSequence$iterator$1(this$0) {
    this.s8_1 = this$0;
    this.r8_1 = this$0.t8_1.f();
  }
  protoOf(TransformingSequence$iterator$1).h = function () {
    return this.s8_1.u8_1(this.r8_1.h());
  };
  protoOf(TransformingSequence$iterator$1).g = function () {
    return this.r8_1.g();
  };
  function TransformingSequence(sequence, transformer) {
    this.t8_1 = sequence;
    this.u8_1 = transformer;
  }
  protoOf(TransformingSequence).f = function () {
    return new TransformingSequence$iterator$1(this);
  };
  function calcNext($this) {
    while ($this.v8_1.g()) {
      var item = $this.v8_1.h();
      if ($this.y8_1.b9_1(item) === $this.y8_1.a9_1) {
        $this.x8_1 = item;
        $this.w8_1 = 1;
        return Unit_instance;
      }
    }
    $this.w8_1 = 0;
  }
  function FilteringSequence$iterator$1(this$0) {
    this.y8_1 = this$0;
    this.v8_1 = this$0.z8_1.f();
    this.w8_1 = -1;
    this.x8_1 = null;
  }
  protoOf(FilteringSequence$iterator$1).h = function () {
    if (this.w8_1 === -1) {
      calcNext(this);
    }
    if (this.w8_1 === 0)
      throw NoSuchElementException_init_$Create$();
    var result = this.x8_1;
    this.x8_1 = null;
    this.w8_1 = -1;
    return result;
  };
  protoOf(FilteringSequence$iterator$1).g = function () {
    if (this.w8_1 === -1) {
      calcNext(this);
    }
    return this.w8_1 === 1;
  };
  function FilteringSequence(sequence, sendWhen, predicate) {
    sendWhen = sendWhen === VOID ? true : sendWhen;
    this.z8_1 = sequence;
    this.a9_1 = sendWhen;
    this.b9_1 = predicate;
  }
  protoOf(FilteringSequence).f = function () {
    return new FilteringSequence$iterator$1(this);
  };
  function emptySet() {
    return EmptySet_getInstance();
  }
  function optimizeReadOnlySet(_this__u8e3s4) {
    switch (_this__u8e3s4.i()) {
      case 0:
        return emptySet();
      case 1:
        return setOf(_this__u8e3s4.f().h());
      default:
        return _this__u8e3s4;
    }
  }
  function hashSetOf(elements) {
    return toCollection(elements, HashSet_init_$Create$_0(mapCapacity(elements.length)));
  }
  function EmptySet() {
    EmptySet_instance = this;
    this.c9_1 = new Long(1993859828, 793161749);
  }
  protoOf(EmptySet).equals = function (other) {
    var tmp;
    if (!(other == null) ? isInterface(other, KtSet) : false) {
      tmp = other.p();
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(EmptySet).hashCode = function () {
    return 0;
  };
  protoOf(EmptySet).toString = function () {
    return '[]';
  };
  protoOf(EmptySet).i = function () {
    return 0;
  };
  protoOf(EmptySet).p = function () {
    return true;
  };
  protoOf(EmptySet).n8 = function (element) {
    return false;
  };
  protoOf(EmptySet).h1 = function (element) {
    if (!false)
      return false;
    var tmp;
    if (false) {
      tmp = element;
    } else {
      tmp = THROW_CCE();
    }
    return this.n8(tmp);
  };
  protoOf(EmptySet).d9 = function (elements) {
    return elements.p();
  };
  protoOf(EmptySet).i1 = function (elements) {
    return this.d9(elements);
  };
  protoOf(EmptySet).f = function () {
    return EmptyIterator_instance;
  };
  var EmptySet_instance;
  function EmptySet_getInstance() {
    if (EmptySet_instance == null)
      new EmptySet();
    return EmptySet_instance;
  }
  function EnumEntriesList(entries) {
    AbstractList.call(this);
    this.e9_1 = entries;
  }
  protoOf(EnumEntriesList).i = function () {
    return this.e9_1.length;
  };
  protoOf(EnumEntriesList).n = function (index) {
    Companion_instance_5.p3(index, this.e9_1.length);
    return this.e9_1[index];
  };
  protoOf(EnumEntriesList).f9 = function (element) {
    if (element === null)
      return false;
    var target = getOrNull(this.e9_1, element.r1_1);
    return target === element;
  };
  protoOf(EnumEntriesList).h1 = function (element) {
    if (!(element instanceof Enum))
      return false;
    return this.f9(element instanceof Enum ? element : THROW_CCE());
  };
  protoOf(EnumEntriesList).g9 = function (element) {
    if (element === null)
      return -1;
    var ordinal = element.r1_1;
    var target = getOrNull(this.e9_1, ordinal);
    return target === element ? ordinal : -1;
  };
  protoOf(EnumEntriesList).j1 = function (element) {
    if (!(element instanceof Enum))
      return -1;
    return this.g9(element instanceof Enum ? element : THROW_CCE());
  };
  function enumEntries(entries) {
    return new EnumEntriesList(entries);
  }
  function getProgressionLastElement(start, end, step) {
    var tmp;
    if (step > 0) {
      tmp = start >= end ? end : end - differenceModulo(end, start, step) | 0;
    } else if (step < 0) {
      tmp = start <= end ? end : end + differenceModulo(start, end, -step | 0) | 0;
    } else {
      throw IllegalArgumentException_init_$Create$_0('Step is zero.');
    }
    return tmp;
  }
  function differenceModulo(a, b, c) {
    return mod(mod(a, c) - mod(b, c) | 0, c);
  }
  function mod(a, b) {
    var mod = a % b | 0;
    return mod >= 0 ? mod : mod + b | 0;
  }
  function Default() {
    Default_instance = this;
    Random.call(this);
    this.h9_1 = defaultPlatformRandom();
  }
  protoOf(Default).i9 = function (bitCount) {
    return this.h9_1.i9(bitCount);
  };
  protoOf(Default).q8 = function () {
    return this.h9_1.q8();
  };
  protoOf(Default).q = function (until) {
    return this.h9_1.q(until);
  };
  protoOf(Default).j9 = function (from, until) {
    return this.h9_1.j9(from, until);
  };
  protoOf(Default).k9 = function () {
    return this.h9_1.k9();
  };
  protoOf(Default).l9 = function (from, until) {
    return this.h9_1.l9(from, until);
  };
  var Default_instance;
  function Default_getInstance() {
    if (Default_instance == null)
      new Default();
    return Default_instance;
  }
  function Random() {
    Default_getInstance();
  }
  protoOf(Random).q8 = function () {
    return this.i9(32);
  };
  protoOf(Random).q = function (until) {
    return this.j9(0, until);
  };
  protoOf(Random).j9 = function (from, until) {
    checkRangeBounds(from, until);
    var n = until - from | 0;
    if (n > 0 || n === -2147483648) {
      var tmp;
      if ((n & (-n | 0)) === n) {
        var bitCount = fastLog2(n);
        tmp = this.i9(bitCount);
      } else {
        var v;
        do {
          var bits = this.q8() >>> 1 | 0;
          v = bits % n | 0;
        }
         while (((bits - v | 0) + (n - 1 | 0) | 0) < 0);
        tmp = v;
      }
      var rnd = tmp;
      return from + rnd | 0;
    } else {
      while (true) {
        var rnd_0 = this.q8();
        if (from <= rnd_0 ? rnd_0 < until : false)
          return rnd_0;
      }
    }
  };
  protoOf(Random).k9 = function () {
    return doubleFromParts(this.i9(26), this.i9(27));
  };
  protoOf(Random).l9 = function (from, until) {
    checkRangeBounds_0(from, until);
    var size = until - from;
    var tmp;
    if (isInfinite(size) && isFinite(from) && isFinite(until)) {
      var r1 = this.k9() * (until / 2 - from / 2);
      tmp = from + r1 + r1;
    } else {
      tmp = from + this.k9() * size;
    }
    var r = tmp;
    return r >= until ? nextDown(until) : r;
  };
  function Random_0(seed) {
    return XorWowRandom_init_$Create$(seed, seed >> 31);
  }
  function checkRangeBounds(from, until) {
    // Inline function 'kotlin.require' call
    if (!(until > from)) {
      var message = boundsErrorMessage(from, until);
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return Unit_instance;
  }
  function fastLog2(value) {
    // Inline function 'kotlin.countLeadingZeroBits' call
    return 31 - clz32(value) | 0;
  }
  function checkRangeBounds_0(from, until) {
    // Inline function 'kotlin.require' call
    if (!(until > from)) {
      var message = boundsErrorMessage(from, until);
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return Unit_instance;
  }
  function boundsErrorMessage(from, until) {
    return 'Random range is empty: [' + toString_1(from) + ', ' + toString_1(until) + ').';
  }
  function takeUpperBits(_this__u8e3s4, bitCount) {
    return (_this__u8e3s4 >>> (32 - bitCount | 0) | 0) & (-bitCount | 0) >> 31;
  }
  function XorWowRandom_init_$Init$(seed1, seed2, $this) {
    XorWowRandom.call($this, seed1, seed2, 0, 0, ~seed1, seed1 << 10 ^ (seed2 >>> 4 | 0));
    return $this;
  }
  function XorWowRandom_init_$Create$(seed1, seed2) {
    return XorWowRandom_init_$Init$(seed1, seed2, objectCreate(protoOf(XorWowRandom)));
  }
  function checkInvariants($this) {
    // Inline function 'kotlin.require' call
    if (!!(($this.m9_1 | $this.n9_1 | $this.o9_1 | $this.p9_1 | $this.q9_1) === 0)) {
      var message = 'Initial state must have at least one non-zero element.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
  }
  function Companion_9() {
    Companion_instance_9 = this;
    this.s9_1 = new Long(0, 0);
  }
  var Companion_instance_9;
  function Companion_getInstance_9() {
    if (Companion_instance_9 == null) {
      Default_getInstance();
      new Companion_9();
    }
    return Companion_instance_9;
  }
  function XorWowRandom(x, y, z, w, v, addend) {
    Companion_getInstance_9();
    Random.call(this);
    this.m9_1 = x;
    this.n9_1 = y;
    this.o9_1 = z;
    this.p9_1 = w;
    this.q9_1 = v;
    this.r9_1 = addend;
    checkInvariants(this);
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < 64)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        this.q8();
      }
       while (inductionVariable < 64);
  }
  protoOf(XorWowRandom).q8 = function () {
    var t = this.m9_1;
    t = t ^ (t >>> 2 | 0);
    this.m9_1 = this.n9_1;
    this.n9_1 = this.o9_1;
    this.o9_1 = this.p9_1;
    var v0 = this.q9_1;
    this.p9_1 = v0;
    t = t ^ t << 1 ^ v0 ^ v0 << 4;
    this.q9_1 = t;
    this.r9_1 = this.r9_1 + 362437 | 0;
    return t + this.r9_1 | 0;
  };
  protoOf(XorWowRandom).i9 = function (bitCount) {
    return takeUpperBits(this.q8(), bitCount);
  };
  function Companion_10() {
    Companion_instance_10 = this;
    this.r_1 = new IntRange(1, 0);
  }
  var Companion_instance_10;
  function Companion_getInstance_10() {
    if (Companion_instance_10 == null) {
      Companion_instance_11;
      new Companion_10();
    }
    return Companion_instance_10;
  }
  function IntRange(start, endInclusive) {
    Companion_getInstance_10();
    IntProgression.call(this, start, endInclusive, 1);
  }
  protoOf(IntRange).w9 = function () {
    return this.x9_1;
  };
  protoOf(IntRange).aa = function () {
    return this.y9_1;
  };
  protoOf(IntRange).p = function () {
    return this.x9_1 > this.y9_1;
  };
  protoOf(IntRange).equals = function (other) {
    var tmp;
    if (other instanceof IntRange) {
      tmp = this.p() && other.p() || (this.x9_1 === other.x9_1 && this.y9_1 === other.y9_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(IntRange).hashCode = function () {
    return this.p() ? -1 : imul(31, this.x9_1) + this.y9_1 | 0;
  };
  protoOf(IntRange).toString = function () {
    return '' + this.x9_1 + '..' + this.y9_1;
  };
  function IntProgressionIterator(first, last, step) {
    IntIterator.call(this);
    this.ba_1 = step;
    this.ca_1 = last;
    this.da_1 = this.ba_1 > 0 ? first <= last : first >= last;
    this.ea_1 = this.da_1 ? first : this.ca_1;
  }
  protoOf(IntProgressionIterator).g = function () {
    return this.da_1;
  };
  protoOf(IntProgressionIterator).q8 = function () {
    var value = this.ea_1;
    if (value === this.ca_1) {
      if (!this.da_1)
        throw NoSuchElementException_init_$Create$();
      this.da_1 = false;
    } else {
      this.ea_1 = this.ea_1 + this.ba_1 | 0;
    }
    return value;
  };
  function Companion_11() {
  }
  protoOf(Companion_11).s = function (rangeStart, rangeEnd, step) {
    return new IntProgression(rangeStart, rangeEnd, step);
  };
  var Companion_instance_11;
  function Companion_getInstance_11() {
    return Companion_instance_11;
  }
  function IntProgression(start, endInclusive, step) {
    if (step === 0)
      throw IllegalArgumentException_init_$Create$_0('Step must be non-zero.');
    if (step === -2147483648)
      throw IllegalArgumentException_init_$Create$_0('Step must be greater than Int.MIN_VALUE to avoid overflow on negation.');
    this.x9_1 = start;
    this.y9_1 = getProgressionLastElement(start, endInclusive, step);
    this.z9_1 = step;
  }
  protoOf(IntProgression).f = function () {
    return new IntProgressionIterator(this.x9_1, this.y9_1, this.z9_1);
  };
  protoOf(IntProgression).p = function () {
    return this.z9_1 > 0 ? this.x9_1 > this.y9_1 : this.x9_1 < this.y9_1;
  };
  protoOf(IntProgression).equals = function (other) {
    var tmp;
    if (other instanceof IntProgression) {
      tmp = this.p() && other.p() || (this.x9_1 === other.x9_1 && this.y9_1 === other.y9_1 && this.z9_1 === other.z9_1);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(IntProgression).hashCode = function () {
    return this.p() ? -1 : imul(31, imul(31, this.x9_1) + this.y9_1 | 0) + this.z9_1 | 0;
  };
  protoOf(IntProgression).toString = function () {
    return this.z9_1 > 0 ? '' + this.x9_1 + '..' + this.y9_1 + ' step ' + this.z9_1 : '' + this.x9_1 + ' downTo ' + this.y9_1 + ' step ' + (-this.z9_1 | 0);
  };
  function appendElement(_this__u8e3s4, element, transform) {
    if (!(transform == null))
      _this__u8e3s4.d(transform(element));
    else {
      if (element == null ? true : isCharSequence(element))
        _this__u8e3s4.d(element);
      else {
        if (element instanceof Char)
          _this__u8e3s4.i6(element.u_1);
        else {
          _this__u8e3s4.d(toString_1(element));
        }
      }
    }
  }
  function digitToIntOrNull(_this__u8e3s4) {
    // Inline function 'kotlin.takeIf' call
    var this_0 = digitOf(_this__u8e3s4, 10);
    var tmp;
    if (this_0 >= 0) {
      tmp = this_0;
    } else {
      tmp = null;
    }
    return tmp;
  }
  function equals_0(_this__u8e3s4, other, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    if (_this__u8e3s4 === other)
      return true;
    if (!ignoreCase)
      return false;
    var thisUpper = uppercaseChar(_this__u8e3s4);
    var otherUpper = uppercaseChar(other);
    var tmp;
    if (thisUpper === otherUpper) {
      tmp = true;
    } else {
      // Inline function 'kotlin.text.lowercaseChar' call
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp$ret$1 = toString(thisUpper).toLowerCase();
      var tmp_0 = charCodeAt(tmp$ret$1, 0);
      // Inline function 'kotlin.text.lowercaseChar' call
      // Inline function 'kotlin.text.lowercase' call
      // Inline function 'kotlin.js.asDynamic' call
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp$ret$5 = toString(otherUpper).toLowerCase();
      tmp = tmp_0 === charCodeAt(tmp$ret$5, 0);
    }
    return tmp;
  }
  function toIntOrNull(_this__u8e3s4) {
    return toIntOrNull_0(_this__u8e3s4, 10);
  }
  function numberFormatError(input) {
    throw NumberFormatException_init_$Create$_0("Invalid number format: '" + input + "'");
  }
  function toIntOrNull_0(_this__u8e3s4, radix) {
    checkRadix(radix);
    var length = _this__u8e3s4.length;
    if (length === 0)
      return null;
    var start;
    var isNegative;
    var limit;
    var firstChar = charCodeAt(_this__u8e3s4, 0);
    if (Char__compareTo_impl_ypi4mb(firstChar, _Char___init__impl__6a9atx(48)) < 0) {
      if (length === 1)
        return null;
      start = 1;
      if (firstChar === _Char___init__impl__6a9atx(45)) {
        isNegative = true;
        limit = -2147483648;
      } else if (firstChar === _Char___init__impl__6a9atx(43)) {
        isNegative = false;
        limit = -2147483647;
      } else
        return null;
    } else {
      start = 0;
      isNegative = false;
      limit = -2147483647;
    }
    var limitForMaxRadix = -59652323;
    var limitBeforeMul = limitForMaxRadix;
    var result = 0;
    var inductionVariable = start;
    if (inductionVariable < length)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var digit = digitOf(charCodeAt(_this__u8e3s4, i), radix);
        if (digit < 0)
          return null;
        if (result < limitBeforeMul) {
          if (limitBeforeMul === limitForMaxRadix) {
            limitBeforeMul = limit / radix | 0;
            if (result < limitBeforeMul) {
              return null;
            }
          } else {
            return null;
          }
        }
        result = imul(result, radix);
        if (result < (limit + digit | 0))
          return null;
        result = result - digit | 0;
      }
       while (inductionVariable < length);
    return isNegative ? result : -result | 0;
  }
  function padStart(_this__u8e3s4, length, padChar) {
    padChar = padChar === VOID ? _Char___init__impl__6a9atx(32) : padChar;
    return toString_1(padStart_0(isCharSequence(_this__u8e3s4) ? _this__u8e3s4 : THROW_CCE(), length, padChar));
  }
  function padStart_0(_this__u8e3s4, length, padChar) {
    padChar = padChar === VOID ? _Char___init__impl__6a9atx(32) : padChar;
    if (length < 0)
      throw IllegalArgumentException_init_$Create$_0('Desired length ' + length + ' is less than zero.');
    if (length <= charSequenceLength(_this__u8e3s4))
      return charSequenceSubSequence(_this__u8e3s4, 0, charSequenceLength(_this__u8e3s4));
    var sb = StringBuilder_init_$Create$(length);
    var inductionVariable = 1;
    var last = length - charSequenceLength(_this__u8e3s4) | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        sb.i6(padChar);
      }
       while (!(i === last));
    sb.d(_this__u8e3s4);
    return sb;
  }
  function lineSequence(_this__u8e3s4) {
    // Inline function 'kotlin.sequences.Sequence' call
    return new lineSequence$$inlined$Sequence$1(_this__u8e3s4);
  }
  function split(_this__u8e3s4, delimiters, ignoreCase, limit) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    limit = limit === VOID ? 0 : limit;
    if (delimiters.length === 1) {
      return split_0(_this__u8e3s4, toString(delimiters[0]), ignoreCase, limit);
    }
    // Inline function 'kotlin.collections.map' call
    var this_0 = asIterable(rangesDelimitedBy(_this__u8e3s4, delimiters, VOID, ignoreCase, limit));
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.f();
    while (_iterator__ex2g4s.g()) {
      var item = _iterator__ex2g4s.h();
      var tmp$ret$2 = substring_1(_this__u8e3s4, item);
      destination.e(tmp$ret$2);
    }
    return destination;
  }
  function contains(_this__u8e3s4, char, ignoreCase) {
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    return indexOf_0(_this__u8e3s4, char, VOID, ignoreCase) >= 0;
  }
  function State() {
    this.fa_1 = 0;
    this.ga_1 = 1;
    this.ha_1 = 2;
  }
  var State_instance;
  function State_getInstance() {
    return State_instance;
  }
  function LinesIterator(string) {
    this.ia_1 = string;
    this.ja_1 = 0;
    this.ka_1 = 0;
    this.la_1 = 0;
    this.ma_1 = 0;
  }
  protoOf(LinesIterator).g = function () {
    if (!(this.ja_1 === 0)) {
      return this.ja_1 === 1;
    }
    if (this.ma_1 < 0) {
      this.ja_1 = 2;
      return false;
    }
    var _delimiterLength = -1;
    var _delimiterStartIndex = charSequenceLength(this.ia_1);
    var inductionVariable = this.ka_1;
    var last = charSequenceLength(this.ia_1);
    if (inductionVariable < last)
      $l$loop: do {
        var idx = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var c = charSequenceGet(this.ia_1, idx);
        if (c === _Char___init__impl__6a9atx(10) || c === _Char___init__impl__6a9atx(13)) {
          _delimiterLength = c === _Char___init__impl__6a9atx(13) && (idx + 1 | 0) < charSequenceLength(this.ia_1) && charSequenceGet(this.ia_1, idx + 1 | 0) === _Char___init__impl__6a9atx(10) ? 2 : 1;
          _delimiterStartIndex = idx;
          break $l$loop;
        }
      }
       while (inductionVariable < last);
    this.ja_1 = 1;
    this.ma_1 = _delimiterLength;
    this.la_1 = _delimiterStartIndex;
    return true;
  };
  protoOf(LinesIterator).h = function () {
    if (!this.g()) {
      throw NoSuchElementException_init_$Create$();
    }
    this.ja_1 = 0;
    var lastIndex = this.la_1;
    var firstIndex = this.ka_1;
    this.ka_1 = this.la_1 + this.ma_1 | 0;
    // Inline function 'kotlin.text.substring' call
    var this_0 = this.ia_1;
    return toString_1(charSequenceSubSequence(this_0, firstIndex, lastIndex));
  };
  function trim(_this__u8e3s4) {
    // Inline function 'kotlin.text.trim' call
    var startIndex = 0;
    var endIndex = charSequenceLength(_this__u8e3s4) - 1 | 0;
    var startFound = false;
    $l$loop: while (startIndex <= endIndex) {
      var index = !startFound ? startIndex : endIndex;
      var p0 = charSequenceGet(_this__u8e3s4, index);
      var match = isWhitespace(p0);
      if (!startFound) {
        if (!match)
          startFound = true;
        else
          startIndex = startIndex + 1 | 0;
      } else {
        if (!match)
          break $l$loop;
        else
          endIndex = endIndex - 1 | 0;
      }
    }
    return charSequenceSubSequence(_this__u8e3s4, startIndex, endIndex + 1 | 0);
  }
  function split_0(_this__u8e3s4, delimiter, ignoreCase, limit) {
    requireNonNegativeLimit(limit);
    var currentOffset = 0;
    var nextIndex = indexOf_1(_this__u8e3s4, delimiter, currentOffset, ignoreCase);
    if (nextIndex === -1 || limit === 1) {
      return listOf(toString_1(_this__u8e3s4));
    }
    var isLimited = limit > 0;
    var result = ArrayList_init_$Create$_0(isLimited ? coerceAtMost(limit, 10) : 10);
    $l$loop: do {
      var tmp2 = currentOffset;
      // Inline function 'kotlin.text.substring' call
      var endIndex = nextIndex;
      var tmp$ret$0 = toString_1(charSequenceSubSequence(_this__u8e3s4, tmp2, endIndex));
      result.e(tmp$ret$0);
      currentOffset = nextIndex + delimiter.length | 0;
      if (isLimited && result.i() === (limit - 1 | 0))
        break $l$loop;
      nextIndex = indexOf_1(_this__u8e3s4, delimiter, currentOffset, ignoreCase);
    }
     while (!(nextIndex === -1));
    var tmp2_0 = currentOffset;
    // Inline function 'kotlin.text.substring' call
    var endIndex_0 = charSequenceLength(_this__u8e3s4);
    var tmp$ret$1 = toString_1(charSequenceSubSequence(_this__u8e3s4, tmp2_0, endIndex_0));
    result.e(tmp$ret$1);
    return result;
  }
  function rangesDelimitedBy(_this__u8e3s4, delimiters, startIndex, ignoreCase, limit) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    limit = limit === VOID ? 0 : limit;
    requireNonNegativeLimit(limit);
    return new DelimitedRangesSequence(_this__u8e3s4, startIndex, limit, rangesDelimitedBy$lambda(delimiters, ignoreCase));
  }
  function substring_1(_this__u8e3s4, range) {
    return toString_1(charSequenceSubSequence(_this__u8e3s4, range.w9(), range.aa() + 1 | 0));
  }
  function indexOf_0(_this__u8e3s4, char, startIndex, ignoreCase) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    var tmp_0;
    if (ignoreCase) {
      tmp_0 = true;
    } else {
      tmp_0 = !(typeof _this__u8e3s4 === 'string');
    }
    if (tmp_0) {
      // Inline function 'kotlin.charArrayOf' call
      var tmp$ret$0 = charArrayOf([char]);
      tmp = indexOfAny(_this__u8e3s4, tmp$ret$0, startIndex, ignoreCase);
    } else {
      // Inline function 'kotlin.text.nativeIndexOf' call
      // Inline function 'kotlin.text.nativeIndexOf' call
      var str = toString(char);
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.indexOf(str, startIndex);
    }
    return tmp;
  }
  function requireNonNegativeLimit(limit) {
    // Inline function 'kotlin.require' call
    if (!(limit >= 0)) {
      var message = 'Limit must be non-negative, but was ' + limit;
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    return Unit_instance;
  }
  function indexOf_1(_this__u8e3s4, string, startIndex, ignoreCase) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    var tmp_0;
    if (ignoreCase) {
      tmp_0 = true;
    } else {
      tmp_0 = !(typeof _this__u8e3s4 === 'string');
    }
    if (tmp_0) {
      tmp = indexOf_2(_this__u8e3s4, string, startIndex, charSequenceLength(_this__u8e3s4), ignoreCase);
    } else {
      // Inline function 'kotlin.text.nativeIndexOf' call
      // Inline function 'kotlin.js.asDynamic' call
      tmp = _this__u8e3s4.indexOf(string, startIndex);
    }
    return tmp;
  }
  function calcNext_0($this) {
    if ($this.pa_1 < 0) {
      $this.na_1 = 0;
      $this.qa_1 = null;
    } else {
      var tmp;
      var tmp_0;
      if ($this.sa_1.va_1 > 0) {
        $this.ra_1 = $this.ra_1 + 1 | 0;
        tmp_0 = $this.ra_1 >= $this.sa_1.va_1;
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp = true;
      } else {
        tmp = $this.pa_1 > charSequenceLength($this.sa_1.ta_1);
      }
      if (tmp) {
        $this.qa_1 = numberRangeToNumber($this.oa_1, get_lastIndex_1($this.sa_1.ta_1));
        $this.pa_1 = -1;
      } else {
        var match = $this.sa_1.wa_1($this.sa_1.ta_1, $this.pa_1);
        if (match == null) {
          $this.qa_1 = numberRangeToNumber($this.oa_1, get_lastIndex_1($this.sa_1.ta_1));
          $this.pa_1 = -1;
        } else {
          var index = match.za();
          var length = match.ab();
          $this.qa_1 = until($this.oa_1, index);
          $this.oa_1 = index + length | 0;
          $this.pa_1 = $this.oa_1 + (length === 0 ? 1 : 0) | 0;
        }
      }
      $this.na_1 = 1;
    }
  }
  function DelimitedRangesSequence$iterator$1(this$0) {
    this.sa_1 = this$0;
    this.na_1 = -1;
    this.oa_1 = coerceIn_0(this$0.ua_1, 0, charSequenceLength(this$0.ta_1));
    this.pa_1 = this.oa_1;
    this.qa_1 = null;
    this.ra_1 = 0;
  }
  protoOf(DelimitedRangesSequence$iterator$1).h = function () {
    if (this.na_1 === -1) {
      calcNext_0(this);
    }
    if (this.na_1 === 0)
      throw NoSuchElementException_init_$Create$();
    var tmp = this.qa_1;
    var result = tmp instanceof IntRange ? tmp : THROW_CCE();
    this.qa_1 = null;
    this.na_1 = -1;
    return result;
  };
  protoOf(DelimitedRangesSequence$iterator$1).g = function () {
    if (this.na_1 === -1) {
      calcNext_0(this);
    }
    return this.na_1 === 1;
  };
  function DelimitedRangesSequence(input, startIndex, limit, getNextMatch) {
    this.ta_1 = input;
    this.ua_1 = startIndex;
    this.va_1 = limit;
    this.wa_1 = getNextMatch;
  }
  protoOf(DelimitedRangesSequence).f = function () {
    return new DelimitedRangesSequence$iterator$1(this);
  };
  function indexOfAny(_this__u8e3s4, chars, startIndex, ignoreCase) {
    startIndex = startIndex === VOID ? 0 : startIndex;
    ignoreCase = ignoreCase === VOID ? false : ignoreCase;
    var tmp;
    if (!ignoreCase && chars.length === 1) {
      tmp = typeof _this__u8e3s4 === 'string';
    } else {
      tmp = false;
    }
    if (tmp) {
      var char = single(chars);
      // Inline function 'kotlin.text.nativeIndexOf' call
      // Inline function 'kotlin.text.nativeIndexOf' call
      var str = toString(char);
      // Inline function 'kotlin.js.asDynamic' call
      return _this__u8e3s4.indexOf(str, startIndex);
    }
    var inductionVariable = coerceAtLeast(startIndex, 0);
    var last = get_lastIndex_1(_this__u8e3s4);
    if (inductionVariable <= last)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var charAtIndex = charSequenceGet(_this__u8e3s4, index);
        var tmp$ret$3;
        $l$block: {
          // Inline function 'kotlin.collections.any' call
          var inductionVariable_0 = 0;
          var last_0 = chars.length;
          while (inductionVariable_0 < last_0) {
            var element = chars[inductionVariable_0];
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (equals_0(element, charAtIndex, ignoreCase)) {
              tmp$ret$3 = true;
              break $l$block;
            }
          }
          tmp$ret$3 = false;
        }
        if (tmp$ret$3)
          return index;
      }
       while (!(index === last));
    return -1;
  }
  function indexOf_2(_this__u8e3s4, other, startIndex, endIndex, ignoreCase, last) {
    last = last === VOID ? false : last;
    var indices = !last ? numberRangeToNumber(coerceAtLeast(startIndex, 0), coerceAtMost(endIndex, charSequenceLength(_this__u8e3s4))) : downTo(coerceAtMost(startIndex, get_lastIndex_1(_this__u8e3s4)), coerceAtLeast(endIndex, 0));
    var tmp;
    if (typeof _this__u8e3s4 === 'string') {
      tmp = typeof other === 'string';
    } else {
      tmp = false;
    }
    if (tmp) {
      var inductionVariable = indices.x9_1;
      var last_0 = indices.y9_1;
      var step = indices.z9_1;
      if (step > 0 && inductionVariable <= last_0 || (step < 0 && last_0 <= inductionVariable))
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + step | 0;
          if (regionMatches(other, 0, _this__u8e3s4, index, other.length, ignoreCase))
            return index;
        }
         while (!(index === last_0));
    } else {
      var inductionVariable_0 = indices.x9_1;
      var last_1 = indices.y9_1;
      var step_0 = indices.z9_1;
      if (step_0 > 0 && inductionVariable_0 <= last_1 || (step_0 < 0 && last_1 <= inductionVariable_0))
        do {
          var index_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + step_0 | 0;
          if (regionMatchesImpl(other, 0, _this__u8e3s4, index_0, charSequenceLength(other), ignoreCase))
            return index_0;
        }
         while (!(index_0 === last_1));
    }
    return -1;
  }
  function get_lastIndex_1(_this__u8e3s4) {
    return charSequenceLength(_this__u8e3s4) - 1 | 0;
  }
  function regionMatchesImpl(_this__u8e3s4, thisOffset, other, otherOffset, length, ignoreCase) {
    if (otherOffset < 0 || thisOffset < 0 || thisOffset > (charSequenceLength(_this__u8e3s4) - length | 0) || otherOffset > (charSequenceLength(other) - length | 0)) {
      return false;
    }
    var inductionVariable = 0;
    if (inductionVariable < length)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!equals_0(charSequenceGet(_this__u8e3s4, thisOffset + index | 0), charSequenceGet(other, otherOffset + index | 0), ignoreCase))
          return false;
      }
       while (inductionVariable < length);
    return true;
  }
  function lineSequence$$inlined$Sequence$1($this_lineSequence) {
    this.bb_1 = $this_lineSequence;
  }
  protoOf(lineSequence$$inlined$Sequence$1).f = function () {
    return new LinesIterator(this.bb_1);
  };
  function rangesDelimitedBy$lambda($delimiters, $ignoreCase) {
    return function ($this$DelimitedRangesSequence, currentIndex) {
      // Inline function 'kotlin.let' call
      var it = indexOfAny($this$DelimitedRangesSequence, $delimiters, currentIndex, $ignoreCase);
      return it < 0 ? null : to(it, 1);
    };
  }
  function _Duration___init__impl__kdtzql(rawValue) {
    return rawValue;
  }
  function _get_rawValue__5zfu4e($this) {
    return $this;
  }
  function _get_value__a43j40_0($this) {
    return shiftRight(_get_rawValue__5zfu4e($this), 1);
  }
  function isInNanos($this) {
    // Inline function 'kotlin.time.Duration.unitDiscriminator' call
    return (convertToInt(_get_rawValue__5zfu4e($this)) & 1) === 0;
  }
  function isInMillis($this) {
    // Inline function 'kotlin.time.Duration.unitDiscriminator' call
    return (convertToInt(_get_rawValue__5zfu4e($this)) & 1) === 1;
  }
  function _get_storageUnit__szjgha($this) {
    return isInNanos($this) ? DurationUnit_NANOSECONDS_getInstance() : DurationUnit_MILLISECONDS_getInstance();
  }
  function Companion_12() {
    Companion_instance_12 = this;
    this.p7_1 = _Duration___init__impl__kdtzql(new Long(0, 0));
    this.q7_1 = durationOfMillis(new Long(-1, 1073741823));
    this.r7_1 = durationOfMillis(new Long(1, -1073741824));
    this.s7_1 = new Long(-16162, 2147483647);
    this.t7_1 = _Duration___init__impl__kdtzql(new Long(-16162, 2147483647));
  }
  protoOf(Companion_12).cb = function (rawValue) {
    // Inline function 'kotlin.apply' call
    var this_0 = new Duration(_Duration___init__impl__kdtzql(rawValue));
    var $this$apply = this_0.o7_1;
    // Inline function 'kotlin.time.durationAssertionsEnabled' call
    if (true) {
      if (isInNanos($this$apply)) {
        var containsArg = _get_value__a43j40_0($this$apply);
        if (!(compare(new Long(387905, -1073741824), containsArg) <= 0 ? compare(containsArg, new Long(-387905, 1073741823)) <= 0 : false))
          throw AssertionError_init_$Create$_0(_get_value__a43j40_0($this$apply).toString() + ' ns is out of nanoseconds range');
      } else {
        var tmp;
        // Inline function 'kotlin.time.isFiniteMillis' call
        var this_1 = _get_value__a43j40_0($this$apply);
        if (!(compare(new Long(1, -1073741824), this_1) < 0 && compare(this_1, new Long(-1, 1073741823)) < 0)) {
          // Inline function 'kotlin.time.isInfiniteMillis' call
          var this_2 = _get_value__a43j40_0($this$apply);
          tmp = !(equalsLong(this_2, new Long(-1, 1073741823)) || equalsLong(this_2, new Long(1, -1073741824)));
        } else {
          tmp = false;
        }
        if (tmp)
          throw AssertionError_init_$Create$_0(_get_value__a43j40_0($this$apply).toString() + ' ms is out of milliseconds range');
        var containsArg_0 = _get_value__a43j40_0($this$apply);
        if (compare(new Long(1108857478, -1074), containsArg_0) <= 0 ? compare(containsArg_0, new Long(-1108857478, 1073)) <= 0 : false)
          throw AssertionError_init_$Create$_0(_get_value__a43j40_0($this$apply).toString() + ' ms is denormalized');
      }
    }
    return this_0.o7_1;
  };
  var Companion_instance_12;
  function Companion_getInstance_12() {
    if (Companion_instance_12 == null)
      new Companion_12();
    return Companion_instance_12;
  }
  function Duration__unaryMinus_impl_x2k1y0($this) {
    var tmp = negate(_get_value__a43j40_0($this));
    // Inline function 'kotlin.time.Duration.unitDiscriminator' call
    var tmp$ret$0 = convertToInt(_get_rawValue__5zfu4e($this)) & 1;
    return durationOf(tmp, tmp$ret$0);
  }
  function Duration__plus_impl_yu9v8f($this, other) {
    var tmp;
    // Inline function 'kotlin.time.Duration.unitDiscriminator' call
    var tmp_0 = convertToInt(_get_rawValue__5zfu4e($this)) & 1;
    // Inline function 'kotlin.time.Duration.unitDiscriminator' call
    if (tmp_0 === (convertToInt(_get_rawValue__5zfu4e(other)) & 1)) {
      var tmp_1;
      if (isInNanos($this)) {
        tmp_1 = durationOfNanosNormalized(add(_get_value__a43j40_0($this), _get_value__a43j40_0(other)));
      } else {
        // Inline function 'kotlin.let' call
        var it = addMillisWithoutOverflow(_get_value__a43j40_0($this), _get_value__a43j40_0(other));
        var tmp_2;
        if (equalsLong(it, new Long(-16162, 2147483647))) {
          throw IllegalArgumentException_init_$Create$_0('Summing infinite durations of different signs yields an undefined result.');
        } else {
          // Inline function 'kotlin.time.isInfiniteMillis' call
          if (equalsLong(it, new Long(-1, 1073741823)) || equalsLong(it, new Long(1, -1073741824))) {
            tmp_2 = durationOfMillis(it);
          } else {
            tmp_2 = durationOfMillisNormalized(it);
          }
        }
        tmp_1 = tmp_2;
      }
      tmp = tmp_1;
    } else {
      if (isInMillis($this)) {
        tmp = addValuesMixedRanges($this, _get_value__a43j40_0($this), _get_value__a43j40_0(other));
      } else {
        tmp = addValuesMixedRanges($this, _get_value__a43j40_0(other), _get_value__a43j40_0($this));
      }
    }
    return tmp;
  }
  function addValuesMixedRanges($this, thisMillis, otherNanos) {
    var otherMillis = nanosToMillis(otherNanos);
    var resultMillis = addMillisWithoutOverflow(thisMillis, otherMillis);
    var tmp;
    if (compare(new Long(1108857478, -1074), resultMillis) <= 0 ? compare(resultMillis, new Long(-1108857478, 1073)) <= 0 : false) {
      var otherNanoRemainder = subtract(otherNanos, millisToNanos(otherMillis));
      tmp = durationOfNanos(add(millisToNanos(resultMillis), otherNanoRemainder));
    } else {
      tmp = durationOfMillis(resultMillis);
    }
    return tmp;
  }
  function Duration__isNegative_impl_pbysfa($this) {
    return compare(_get_rawValue__5zfu4e($this), new Long(0, 0)) < 0;
  }
  function Duration__isInfinite_impl_tsn9y3($this) {
    return equalsLong(_get_rawValue__5zfu4e($this), _get_rawValue__5zfu4e(Companion_getInstance_12().q7_1)) || equalsLong(_get_rawValue__5zfu4e($this), _get_rawValue__5zfu4e(Companion_getInstance_12().r7_1));
  }
  function Duration__isFinite_impl_rzjsps($this) {
    return !Duration__isInfinite_impl_tsn9y3($this);
  }
  function _Duration___get_absoluteValue__impl__vr7i6w($this) {
    return Duration__isNegative_impl_pbysfa($this) ? Duration__unaryMinus_impl_x2k1y0($this) : $this;
  }
  function Duration__compareTo_impl_pchp0f($this, other) {
    var compareBits = bitwiseXor(_get_rawValue__5zfu4e($this), _get_rawValue__5zfu4e(other));
    if (compare(compareBits, new Long(0, 0)) < 0 || (convertToInt(compareBits) & 1) === 0)
      return _get_rawValue__5zfu4e($this).z1(_get_rawValue__5zfu4e(other));
    // Inline function 'kotlin.time.Duration.unitDiscriminator' call
    var tmp = convertToInt(_get_rawValue__5zfu4e($this)) & 1;
    // Inline function 'kotlin.time.Duration.unitDiscriminator' call
    var r = tmp - (convertToInt(_get_rawValue__5zfu4e(other)) & 1) | 0;
    return Duration__isNegative_impl_pbysfa($this) ? -r | 0 : r;
  }
  function Duration__compareTo_impl_pchp0f_0($this, other) {
    return Duration__compareTo_impl_pchp0f($this.o7_1, other instanceof Duration ? other.o7_1 : THROW_CCE());
  }
  function _Duration___get_hoursComponent__impl__7hllxa($this) {
    var tmp;
    if (Duration__isInfinite_impl_tsn9y3($this)) {
      tmp = 0;
    } else {
      // Inline function 'kotlin.Long.rem' call
      var this_0 = _Duration___get_inWholeHours__impl__kb9f3j($this);
      var tmp$ret$0 = modulo(this_0, fromInt(24));
      tmp = convertToInt(tmp$ret$0);
    }
    return tmp;
  }
  function _Duration___get_minutesComponent__impl__ctvd8u($this) {
    var tmp;
    if (Duration__isInfinite_impl_tsn9y3($this)) {
      tmp = 0;
    } else {
      // Inline function 'kotlin.Long.rem' call
      var this_0 = _Duration___get_inWholeMinutes__impl__dognoh($this);
      var tmp$ret$0 = modulo(this_0, fromInt(60));
      tmp = convertToInt(tmp$ret$0);
    }
    return tmp;
  }
  function _Duration___get_secondsComponent__impl__if34a6($this) {
    var tmp;
    if (Duration__isInfinite_impl_tsn9y3($this)) {
      tmp = 0;
    } else {
      // Inline function 'kotlin.Long.rem' call
      var this_0 = _Duration___get_inWholeSeconds__impl__hpy7b3($this);
      var tmp$ret$0 = modulo(this_0, fromInt(60));
      tmp = convertToInt(tmp$ret$0);
    }
    return tmp;
  }
  function _Duration___get_nanosecondsComponent__impl__nh19kq($this) {
    var tmp;
    if (Duration__isInfinite_impl_tsn9y3($this)) {
      tmp = 0;
    } else if (isInMillis($this)) {
      // Inline function 'kotlin.Long.rem' call
      var this_0 = _get_value__a43j40_0($this);
      var tmp$ret$0 = modulo(this_0, fromInt(1000));
      tmp = convertToInt(millisToNanos(tmp$ret$0));
    } else {
      var tmp0 = _get_value__a43j40_0($this);
      // Inline function 'kotlin.Long.rem' call
      var other = 1000000000;
      var tmp$ret$1 = modulo(tmp0, fromInt(other));
      tmp = convertToInt(tmp$ret$1);
    }
    return tmp;
  }
  function Duration__toLong_impl_shr43i($this, unit) {
    var tmp0_subject = _get_rawValue__5zfu4e($this);
    return equalsLong(tmp0_subject, _get_rawValue__5zfu4e(Companion_getInstance_12().q7_1)) ? new Long(-1, 2147483647) : equalsLong(tmp0_subject, _get_rawValue__5zfu4e(Companion_getInstance_12().r7_1)) ? new Long(0, -2147483648) : convertDurationUnit_0(_get_value__a43j40_0($this), _get_storageUnit__szjgha($this), unit);
  }
  function _Duration___get_inWholeDays__impl__7bvpxz($this) {
    return Duration__toLong_impl_shr43i($this, DurationUnit_DAYS_getInstance());
  }
  function _Duration___get_inWholeHours__impl__kb9f3j($this) {
    return Duration__toLong_impl_shr43i($this, DurationUnit_HOURS_getInstance());
  }
  function _Duration___get_inWholeMinutes__impl__dognoh($this) {
    return Duration__toLong_impl_shr43i($this, DurationUnit_MINUTES_getInstance());
  }
  function _Duration___get_inWholeSeconds__impl__hpy7b3($this) {
    return Duration__toLong_impl_shr43i($this, DurationUnit_SECONDS_getInstance());
  }
  function _Duration___get_inWholeMilliseconds__impl__msfiry($this) {
    return isInMillis($this) && Duration__isFinite_impl_rzjsps($this) ? _get_value__a43j40_0($this) : Duration__toLong_impl_shr43i($this, DurationUnit_MILLISECONDS_getInstance());
  }
  function _Duration___get_inWholeMicroseconds__impl__8oe8vv($this) {
    return Duration__toLong_impl_shr43i($this, DurationUnit_MICROSECONDS_getInstance());
  }
  function Duration__toString_impl_8d916b($this) {
    var tmp0_subject = _get_rawValue__5zfu4e($this);
    var tmp;
    if (equalsLong(tmp0_subject, new Long(0, 0))) {
      tmp = '0s';
    } else if (equalsLong(tmp0_subject, _get_rawValue__5zfu4e(Companion_getInstance_12().q7_1))) {
      tmp = 'Infinity';
    } else if (equalsLong(tmp0_subject, _get_rawValue__5zfu4e(Companion_getInstance_12().r7_1))) {
      tmp = '-Infinity';
    } else {
      var isNegative = Duration__isNegative_impl_pbysfa($this);
      // Inline function 'kotlin.text.buildString' call
      // Inline function 'kotlin.apply' call
      var this_0 = StringBuilder_init_$Create$_0();
      if (isNegative) {
        this_0.i6(_Char___init__impl__6a9atx(45));
      }
      // Inline function 'kotlin.time.Duration.toComponents' call
      var this_1 = _Duration___get_absoluteValue__impl__vr7i6w($this);
      var tmp0 = _Duration___get_inWholeDays__impl__7bvpxz(this_1);
      var tmp2 = _Duration___get_hoursComponent__impl__7hllxa(this_1);
      var tmp4 = _Duration___get_minutesComponent__impl__ctvd8u(this_1);
      var tmp6 = _Duration___get_secondsComponent__impl__if34a6(this_1);
      var nanoseconds = _Duration___get_nanosecondsComponent__impl__nh19kq(this_1);
      var hasDays = !equalsLong(tmp0, new Long(0, 0));
      var hasHours = !(tmp2 === 0);
      var hasMinutes = !(tmp4 === 0);
      var hasSeconds = !(tmp6 === 0) || !(nanoseconds === 0);
      var components = 0;
      if (hasDays) {
        this_0.t6(tmp0).i6(_Char___init__impl__6a9atx(100));
        components = components + 1 | 0;
      }
      if (hasHours || (hasDays && (hasMinutes || hasSeconds))) {
        var _unary__edvuaz = components;
        components = _unary__edvuaz + 1 | 0;
        if (_unary__edvuaz > 0) {
          this_0.i6(_Char___init__impl__6a9atx(32));
        }
        this_0.s6(tmp2).i6(_Char___init__impl__6a9atx(104));
      }
      if (hasMinutes || (hasSeconds && (hasHours || hasDays))) {
        var _unary__edvuaz_0 = components;
        components = _unary__edvuaz_0 + 1 | 0;
        if (_unary__edvuaz_0 > 0) {
          this_0.i6(_Char___init__impl__6a9atx(32));
        }
        this_0.s6(tmp4).i6(_Char___init__impl__6a9atx(109));
      }
      if (hasSeconds) {
        var _unary__edvuaz_1 = components;
        components = _unary__edvuaz_1 + 1 | 0;
        if (_unary__edvuaz_1 > 0) {
          this_0.i6(_Char___init__impl__6a9atx(32));
        }
        if (!(tmp6 === 0) || hasDays || hasHours || hasMinutes) {
          appendFractional($this, this_0, tmp6, nanoseconds, 9, 's', false);
        } else if (nanoseconds >= 1000000) {
          appendFractional($this, this_0, nanoseconds / 1000000 | 0, nanoseconds % 1000000 | 0, 6, 'ms', false);
        } else if (nanoseconds >= 1000) {
          appendFractional($this, this_0, nanoseconds / 1000 | 0, nanoseconds % 1000 | 0, 3, 'us', false);
        } else
          this_0.s6(nanoseconds).h6('ns');
      }
      if (isNegative && components > 1) {
        this_0.u6(1, _Char___init__impl__6a9atx(40)).i6(_Char___init__impl__6a9atx(41));
      }
      tmp = this_0.toString();
    }
    return tmp;
  }
  function appendFractional($this, $receiver, whole, fractional, fractionalSize, unit, isoZeroes) {
    $receiver.s6(whole);
    if (!(fractional === 0)) {
      $receiver.i6(_Char___init__impl__6a9atx(46));
      var fracString = padStart(fractional.toString(), fractionalSize, _Char___init__impl__6a9atx(48));
      var tmp$ret$0;
      $l$block: {
        // Inline function 'kotlin.text.indexOfLast' call
        var inductionVariable = charSequenceLength(fracString) - 1 | 0;
        if (0 <= inductionVariable)
          do {
            var index = inductionVariable;
            inductionVariable = inductionVariable + -1 | 0;
            if (!(charSequenceGet(fracString, index) === _Char___init__impl__6a9atx(48))) {
              tmp$ret$0 = index;
              break $l$block;
            }
          }
           while (0 <= inductionVariable);
        tmp$ret$0 = -1;
      }
      var nonZeroDigits = tmp$ret$0 + 1 | 0;
      if (!isoZeroes && nonZeroDigits < 3) {
        // Inline function 'kotlin.text.appendRange' call
        $receiver.v6(fracString, 0, nonZeroDigits);
      } else {
        // Inline function 'kotlin.text.appendRange' call
        var endIndex = imul((nonZeroDigits + 2 | 0) / 3 | 0, 3);
        $receiver.v6(fracString, 0, endIndex);
      }
    }
    $receiver.h6(unit);
  }
  function Duration__hashCode_impl_u4exz6($this) {
    return $this.hashCode();
  }
  function Duration__equals_impl_ygj6w6($this, other) {
    if (!(other instanceof Duration))
      return false;
    var tmp0_other_with_cast = other.o7_1;
    if (!equalsLong($this, tmp0_other_with_cast))
      return false;
    return true;
  }
  function Duration(rawValue) {
    Companion_getInstance_12();
    this.o7_1 = rawValue;
  }
  protoOf(Duration).db = function (other) {
    return Duration__compareTo_impl_pchp0f(this.o7_1, other);
  };
  protoOf(Duration).g1 = function (other) {
    return Duration__compareTo_impl_pchp0f_0(this, other);
  };
  protoOf(Duration).toString = function () {
    return Duration__toString_impl_8d916b(this.o7_1);
  };
  protoOf(Duration).hashCode = function () {
    return Duration__hashCode_impl_u4exz6(this.o7_1);
  };
  protoOf(Duration).equals = function (other) {
    return Duration__equals_impl_ygj6w6(this.o7_1, other);
  };
  function durationOfMillis(normalMillis) {
    var tmp = Companion_getInstance_12();
    // Inline function 'kotlin.Long.plus' call
    var this_0 = shiftLeft(normalMillis, 1);
    var tmp$ret$0 = add(this_0, fromInt(1));
    return tmp.cb(tmp$ret$0);
  }
  function toDuration(_this__u8e3s4, unit) {
    var valueInNs = convertDurationUnit(_this__u8e3s4, unit, DurationUnit_NANOSECONDS_getInstance());
    // Inline function 'kotlin.require' call
    if (!!isNaN_0(valueInNs)) {
      var message = 'Duration value cannot be NaN.';
      throw IllegalArgumentException_init_$Create$_0(toString_1(message));
    }
    var nanos = roundToLong(valueInNs);
    var tmp;
    if (compare(new Long(387905, -1073741824), nanos) <= 0 ? compare(nanos, new Long(-387905, 1073741823)) <= 0 : false) {
      tmp = durationOfNanos(nanos);
    } else {
      var millis = roundToLong(convertDurationUnit(_this__u8e3s4, unit, DurationUnit_MILLISECONDS_getInstance()));
      tmp = durationOfMillisNormalized(millis);
    }
    return tmp;
  }
  function durationOf(normalValue, unitDiscriminator) {
    var tmp = Companion_getInstance_12();
    // Inline function 'kotlin.Long.plus' call
    var this_0 = shiftLeft(normalValue, 1);
    var tmp$ret$0 = add(this_0, fromInt(unitDiscriminator));
    return tmp.cb(tmp$ret$0);
  }
  function durationOfNanosNormalized(nanos) {
    var tmp;
    if (compare(new Long(387905, -1073741824), nanos) <= 0 ? compare(nanos, new Long(-387905, 1073741823)) <= 0 : false) {
      tmp = durationOfNanos(nanos);
    } else {
      tmp = durationOfMillis(nanosToMillis(nanos));
    }
    return tmp;
  }
  function addMillisWithoutOverflow(_this__u8e3s4, other) {
    var tmp;
    // Inline function 'kotlin.time.isInfiniteMillis' call
    if (equalsLong(_this__u8e3s4, new Long(-1, 1073741823)) || equalsLong(_this__u8e3s4, new Long(1, -1073741824))) {
      var tmp_0;
      var tmp_1;
      // Inline function 'kotlin.time.isFiniteMillis' call
      if (compare(new Long(1, -1073741824), other) < 0 && compare(other, new Long(-1, 1073741823)) < 0) {
        tmp_1 = true;
      } else {
        // Inline function 'kotlin.time.sameSign' call
        tmp_1 = compare(bitwiseXor(_this__u8e3s4, other), new Long(0, 0)) >= 0;
      }
      if (tmp_1) {
        tmp_0 = _this__u8e3s4;
      } else {
        tmp_0 = new Long(-16162, 2147483647);
      }
      tmp = tmp_0;
    } else {
      // Inline function 'kotlin.time.isInfiniteMillis' call
      if (equalsLong(other, new Long(-1, 1073741823)) || equalsLong(other, new Long(1, -1073741824))) {
        tmp = other;
      } else {
        tmp = coerceIn_2(add(_this__u8e3s4, other), new Long(1, -1073741824), new Long(-1, 1073741823));
      }
    }
    return tmp;
  }
  function durationOfMillisNormalized(millis) {
    var tmp;
    if (compare(new Long(1108857478, -1074), millis) <= 0 ? compare(millis, new Long(-1108857478, 1073)) <= 0 : false) {
      tmp = durationOfNanos(millisToNanos(millis));
    } else {
      tmp = durationOfMillis(coerceIn_2(millis, new Long(1, -1073741824), new Long(-1, 1073741823)));
    }
    return tmp;
  }
  function nanosToMillis(nanos) {
    // Inline function 'kotlin.Long.div' call
    return divide(nanos, fromInt(1000000));
  }
  function millisToNanos(millis) {
    // Inline function 'kotlin.Long.times' call
    return multiply(millis, fromInt(1000000));
  }
  function durationOfNanos(normalNanos) {
    return Companion_getInstance_12().cb(shiftLeft(normalNanos, 1));
  }
  function _ValueTimeMark___init__impl__uyfl2m(reading) {
    return reading;
  }
  function _ValueTimeMark___get_reading__impl__5qz8rd($this) {
    return $this;
  }
  function ValueTimeMark__elapsedNow_impl_eonqvs($this) {
    return MonotonicTimeSource_getInstance().k7($this);
  }
  function ValueTimeMark__minus_impl_f87sko($this, other) {
    if (!(other instanceof ValueTimeMark))
      throw IllegalArgumentException_init_$Create$_0('Subtracting or comparing time marks from different time sources is not possible: ' + ValueTimeMark__toString_impl_ow3ax6($this) + ' and ' + toString_1(other));
    return ValueTimeMark__minus_impl_f87sko_0($this, other.eb_1);
  }
  function ValueTimeMark__minus_impl_f87sko_0($this, other) {
    return MonotonicTimeSource_getInstance().l7($this, other);
  }
  function ValueTimeMark__toString_impl_ow3ax6($this) {
    return 'ValueTimeMark(reading=' + toString_1($this) + ')';
  }
  function ValueTimeMark__hashCode_impl_oduu93($this) {
    return hashCode_0($this);
  }
  function ValueTimeMark__equals_impl_uc54jh($this, other) {
    if (!(other instanceof ValueTimeMark))
      return false;
    var tmp0_other_with_cast = other.eb_1;
    if (!equals($this, tmp0_other_with_cast))
      return false;
    return true;
  }
  function ValueTimeMark__compareTo_impl_uoccns($this, other) {
    return $this.fb((!(other == null) ? isInterface(other, ComparableTimeMark) : false) ? other : THROW_CCE());
  }
  function ValueTimeMark(reading) {
    this.eb_1 = reading;
  }
  protoOf(ValueTimeMark).gb = function () {
    return ValueTimeMark__elapsedNow_impl_eonqvs(this.eb_1);
  };
  protoOf(ValueTimeMark).hb = function (other) {
    return ValueTimeMark__minus_impl_f87sko(this.eb_1, other);
  };
  protoOf(ValueTimeMark).toString = function () {
    return ValueTimeMark__toString_impl_ow3ax6(this.eb_1);
  };
  protoOf(ValueTimeMark).hashCode = function () {
    return ValueTimeMark__hashCode_impl_oduu93(this.eb_1);
  };
  protoOf(ValueTimeMark).equals = function (other) {
    return ValueTimeMark__equals_impl_uc54jh(this.eb_1, other);
  };
  protoOf(ValueTimeMark).g1 = function (other) {
    return ValueTimeMark__compareTo_impl_uoccns(this, other);
  };
  function Monotonic() {
  }
  protoOf(Monotonic).i7 = function () {
    return MonotonicTimeSource_getInstance().i7();
  };
  protoOf(Monotonic).toString = function () {
    return toString_1(MonotonicTimeSource_getInstance());
  };
  var Monotonic_instance;
  function Monotonic_getInstance() {
    return Monotonic_instance;
  }
  function ComparableTimeMark() {
  }
  function UnsafeLazyImpl(initializer) {
    this.ib_1 = initializer;
    this.jb_1 = UNINITIALIZED_VALUE_instance;
  }
  protoOf(UnsafeLazyImpl).l1 = function () {
    if (this.jb_1 === UNINITIALIZED_VALUE_instance) {
      this.jb_1 = ensureNotNull(this.ib_1)();
      this.ib_1 = null;
    }
    return this.jb_1;
  };
  protoOf(UnsafeLazyImpl).kb = function () {
    return !(this.jb_1 === UNINITIALIZED_VALUE_instance);
  };
  protoOf(UnsafeLazyImpl).toString = function () {
    return this.kb() ? toString_0(this.l1()) : 'Lazy value not initialized yet.';
  };
  function UNINITIALIZED_VALUE() {
  }
  var UNINITIALIZED_VALUE_instance;
  function UNINITIALIZED_VALUE_getInstance() {
    return UNINITIALIZED_VALUE_instance;
  }
  function Pair(first, second) {
    this.xa_1 = first;
    this.ya_1 = second;
  }
  protoOf(Pair).toString = function () {
    return '(' + toString_0(this.xa_1) + ', ' + toString_0(this.ya_1) + ')';
  };
  protoOf(Pair).za = function () {
    return this.xa_1;
  };
  protoOf(Pair).ab = function () {
    return this.ya_1;
  };
  protoOf(Pair).hashCode = function () {
    var result = this.xa_1 == null ? 0 : hashCode_0(this.xa_1);
    result = imul(result, 31) + (this.ya_1 == null ? 0 : hashCode_0(this.ya_1)) | 0;
    return result;
  };
  protoOf(Pair).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Pair))
      return false;
    if (!equals(this.xa_1, other.xa_1))
      return false;
    if (!equals(this.ya_1, other.ya_1))
      return false;
    return true;
  };
  function to(_this__u8e3s4, that) {
    return new Pair(_this__u8e3s4, that);
  }
  function settle(_this__u8e3s4) {
    var k = 0;
    $l$loop: while (true) {
      var tmp;
      if (!_this__u8e3s4.dd() && !_this__u8e3s4.ed() && !_this__u8e3s4.dc_1) {
        var _unary__edvuaz = k;
        k = _unary__edvuaz + 1 | 0;
        tmp = _unary__edvuaz < 600;
      } else {
        tmp = false;
      }
      if (!tmp) {
        break $l$loop;
      }
      _this__u8e3s4.fd();
    }
  }
  function about($this, $receiver, s) {
    return ($receiver.k9() + $receiver.k9() + $receiver.k9() - 1.5) * s * 1.15;
  }
  function alive($this, $receiver) {
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = until($receiver.pb_1, $receiver.qb_1);
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var inductionVariable = tmp0.x9_1;
    var last = tmp0.y9_1;
    if (inductionVariable <= last)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var it = element;
        if ($receiver.rb_1[it] === 0 && !$receiver.qd(it).gd_1.equals(Mat_FRIEND_getInstance())) {
          destination.e(element);
        }
      }
       while (!(element === last));
    return destination;
  }
  function lead($this, $receiver, i) {
    var w = $receiver.nb_1;
    var x = $receiver.ng(w.yd_1[i], w.ae_1[i]);
    var z = $receiver.og(w.yd_1[i], w.ae_1[i]);
    if ($receiver.lb_1.tg_1 === 0 || $receiver.cc_1 > 0) {
      // Inline function 'kotlin.doubleArrayOf' call
      return new Float64Array([x, w.zd_1[i], z]);
    }
    var a = $receiver.lb_1.tg_1 / 4096.0 * 20.3;
    var c = 1 - a * a / 2;
    // Inline function 'kotlin.doubleArrayOf' call
    return new Float64Array([x * c - z * a, w.zd_1[i], z * c + x * a]);
  }
  function shot($this, $receiver, r, miss) {
    // Inline function 'kotlin.intArrayOf' call
    return new Int32Array([roundToInt(($receiver[0] + about($this, r, miss)) * 100), roundToInt(($receiver[1] + about($this, r, miss)) * 100), roundToInt($receiver[2] * 100)]);
  }
  function seen($this, s, c) {
    var w = s.nb_1;
    var all = alive($this, s);
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = c.f();
    while (_iterator__ex2g4s.g()) {
      var element = _iterator__ex2g4s.h();
      var tmp$ret$3;
      $l$block_0: {
        // Inline function 'kotlin.collections.none' call
        var tmp;
        if (isInterface(all, Collection)) {
          tmp = all.p();
        } else {
          tmp = false;
        }
        if (tmp) {
          tmp$ret$3 = true;
          break $l$block_0;
        }
        var _iterator__ex2g4s_0 = all.f();
        while (_iterator__ex2g4s_0.g()) {
          var element_0 = _iterator__ex2g4s_0.h();
          var tmp_0;
          var tmp_1;
          var tmp_2;
          if (!(element_0 === element)) {
            // Inline function 'kotlin.math.abs' call
            var x = w.yd_1[element_0] - w.yd_1[element];
            tmp_2 = Math.abs(x) < 0.3;
          } else {
            tmp_2 = false;
          }
          if (tmp_2) {
            // Inline function 'kotlin.math.abs' call
            var x_0 = w.zd_1[element_0] - w.zd_1[element];
            tmp_1 = Math.abs(x_0) < 0.3;
          } else {
            tmp_1 = false;
          }
          if (tmp_1) {
            tmp_0 = s.og(w.yd_1[element_0], w.ae_1[element_0]) > s.og(w.yd_1[element], w.ae_1[element]) + 0.3;
          } else {
            tmp_0 = false;
          }
          if (tmp_0) {
            tmp$ret$3 = false;
            break $l$block_0;
          }
        }
        tmp$ret$3 = true;
      }
      if (tmp$ret$3) {
        destination.e(element);
      }
    }
    var v = destination;
    // Inline function 'kotlin.collections.ifEmpty' call
    var tmp_3;
    if (v.p()) {
      tmp_3 = c;
    } else {
      tmp_3 = v;
    }
    return tmp_3;
  }
  function worth($this, s, before) {
    if (s.dc_1)
      return -1000.0;
    if (s.ed())
      return 1000.0;
    var w = s.nb_1;
    var low = 0.0;
    var _iterator__ex2g4s = alive($this, s).f();
    while (_iterator__ex2g4s.g()) {
      var i = _iterator__ex2g4s.h();
      // Inline function 'kotlin.math.sqrt' call
      var x = w.yd_1[i] * w.yd_1[i] + w.ae_1[i] * w.ae_1[i];
      var d = Math.sqrt(x);
      var tmp = low;
      // Inline function 'kotlin.math.min' call
      low = tmp + (0.12 * Math.min(d, 3.0) - 0.05 * w.zd_1[i]);
    }
    var fear = 0.0;
    if (s.ec_1 > 0) {
      var inductionVariable = s.pb_1;
      var last = s.qb_1;
      if (inductionVariable < last)
        do {
          var i_0 = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (s.qd(i_0).gd_1.equals(Mat_FRIEND_getInstance())) {
            var p = s.qd(i_0);
            var tmp_0 = fear;
            // Inline function 'kotlin.math.abs' call
            var x_0 = w.yd_1[i_0] - p.md_1 / 100.0;
            var tmp_1 = Math.abs(x_0);
            // Inline function 'kotlin.math.abs' call
            var x_1 = w.ae_1[i_0] - p.od_1 / 100.0;
            fear = tmp_0 + (tmp_1 + Math.abs(x_1));
          }
        }
         while (inductionVariable < last);
    }
    return (before - s.gc_1 | 0) * 2.0 + low * 0.35 - fear * 1.5;
  }
  function choose$most($s, a, out, c) {
    var tmp = Bots_instance;
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = a.f();
    while (_iterator__ex2g4s.g()) {
      var element = _iterator__ex2g4s.h();
      if ($s.qd(element).hd_1 === c) {
        destination.e(element);
      }
    }
    var tmp0 = seen(tmp, $s, destination);
    var tmp$ret$3;
    $l$block: {
      // Inline function 'kotlin.collections.maxOfOrNull' call
      var iterator = tmp0.f();
      if (!iterator.g()) {
        tmp$ret$3 = null;
        break $l$block;
      }
      var it = iterator.h();
      var maxValue = $s.wg(it, out);
      while (iterator.g()) {
        var it_0 = iterator.h();
        var v = $s.wg(it_0, out);
        if (compareTo_0(maxValue, v) < 0) {
          maxValue = v;
        }
      }
      tmp$ret$3 = maxValue;
    }
    var tmp0_elvis_lhs = tmp$ret$3;
    return tmp0_elvis_lhs == null ? 0 : tmp0_elvis_lhs;
  }
  function Bots() {
  }
  protoOf(Bots).xg = function (_this__u8e3s4, p) {
    return _this__u8e3s4.yg(p[0], p[1], p[2]);
  };
  protoOf(Bots).zg = function (s, r) {
    var a = alive(this, s);
    if (a.p())
      return Unit_instance;
    var w = s.nb_1;
    // Inline function 'kotlin.collections.minOf' call
    var iterator = a.f();
    if (!iterator.g())
      throw NoSuchElementException_init_$Create$();
    var it = iterator.h();
    var minValue = w.yd_1[it];
    while (iterator.g()) {
      var it_0 = iterator.h();
      var v = w.yd_1[it_0];
      // Inline function 'kotlin.comparisons.minOf' call
      var a_0 = minValue;
      minValue = Math.min(a_0, v);
    }
    var x0 = minValue - 0.4;
    // Inline function 'kotlin.collections.maxOf' call
    var iterator_0 = a.f();
    if (!iterator_0.g())
      throw NoSuchElementException_init_$Create$();
    var it_1 = iterator_0.h();
    var maxValue = w.yd_1[it_1];
    while (iterator_0.g()) {
      var it_2 = iterator_0.h();
      var v_0 = w.yd_1[it_2];
      // Inline function 'kotlin.comparisons.maxOf' call
      var a_1 = maxValue;
      maxValue = Math.max(a_1, v_0);
    }
    var x1 = maxValue + 0.4;
    // Inline function 'kotlin.collections.maxOf' call
    var iterator_1 = a.f();
    if (!iterator_1.g())
      throw NoSuchElementException_init_$Create$();
    var it_3 = iterator_1.h();
    var maxValue_0 = w.zd_1[it_3];
    while (iterator_1.g()) {
      var it_4 = iterator_1.h();
      var v_1 = w.zd_1[it_4];
      // Inline function 'kotlin.comparisons.maxOf' call
      var a_2 = maxValue_0;
      maxValue_0 = Math.max(a_2, v_1);
    }
    var y1 = maxValue_0 + 0.5;
    var tmp = r.l9(x0, x1);
    // Inline function 'kotlin.math.max' call
    var tmp$ret$12 = Math.max(0.2, y1);
    // Inline function 'kotlin.doubleArrayOf' call
    var tmp$ret$13 = new Float64Array([tmp, r.l9(0.1, tmp$ret$12), 0.0]);
    this.xg(s, shot(this, tmp$ret$13, r, 0.1));
  };
  protoOf(Bots).ah = function (s) {
    if (!s.mb_1.equals(Rule_COLOR_getInstance()) || s.zb_1 === s.ac_1 || s.tb_1 < 2)
      return false;
    var a = alive(this, s);
    var out = new Int32Array(s.qb_1);
    return choose$most(s, a, out, s.ac_1) > choose$most(s, a, out, s.zb_1) && s.bh();
  };
  protoOf(Bots).ch = function (s, r, ideas, miss) {
    var a = alive(this, s);
    if (a.p()) {
      // Inline function 'kotlin.intArrayOf' call
      return new Int32Array([0, 100, 0]);
    }
    var before = s.gc_1;
    var best = -1.0E9;
    var way = lead(this, s, random(a, r));
    var tmp;
    if (s.mb_1.equals(Rule_COLOR_getInstance())) {
      // Inline function 'kotlin.collections.filter' call
      // Inline function 'kotlin.collections.filterTo' call
      var destination = ArrayList_init_$Create$();
      var _iterator__ex2g4s = a.f();
      while (_iterator__ex2g4s.g()) {
        var element = _iterator__ex2g4s.h();
        if (s.qd(element).hd_1 === s.zb_1) {
          destination.e(element);
        }
      }
      // Inline function 'kotlin.collections.ifEmpty' call
      var this_0 = seen(this, s, destination);
      var tmp_0;
      if (this_0.p()) {
        tmp_0 = a;
      } else {
        tmp_0 = this_0;
      }
      tmp = tmp_0;
    } else {
      tmp = a;
    }
    var c = tmp;
    var inductionVariable = 0;
    // Inline function 'kotlin.math.min' call
    var b = imul(c.i(), 2);
    var last = Math.min(ideas, b);
    if (inductionVariable < last)
      do {
        var k = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp_1;
        if (k === 0) {
          var tmp$ret$7;
          $l$block: {
            // Inline function 'kotlin.collections.minBy' call
            var iterator = c.f();
            if (!iterator.g())
              throw NoSuchElementException_init_$Create$();
            var minElem = iterator.h();
            if (!iterator.g()) {
              tmp$ret$7 = minElem;
              break $l$block;
            }
            var it = minElem;
            var minValue = s.nb_1.zd_1[it];
            do {
              var e = iterator.h();
              var v = s.nb_1.zd_1[e];
              if (compareTo_0(minValue, v) > 0) {
                minElem = e;
                minValue = v;
              }
            }
             while (iterator.g());
            tmp$ret$7 = minElem;
          }
          tmp_1 = tmp$ret$7;
        } else {
          tmp_1 = random(c, r);
        }
        var i = tmp_1;
        var p = lead(this, s, i);
        var t = s.dh();
        this.xg(t, shot(this, p, r, 0.0));
        settle(t);
        var v_0 = worth(this, t, before);
        if (v_0 > best) {
          best = v_0;
          way = p;
        }
      }
       while (inductionVariable < last);
    return shot(this, way, r, miss);
  };
  var Bots_instance;
  function Bots_getInstance() {
    return Bots_instance;
  }
  function Feast(id, weak, before, after, fixed, days, lands) {
    this.eh_1 = id;
    this.fh_1 = weak;
    this.gh_1 = before;
    this.hh_1 = after;
    this.ih_1 = fixed;
    this.jh_1 = days;
    this.kh_1 = lands;
  }
  protoOf(Feast).lh = function (day) {
    var tmp;
    if (this.ih_1 === 0) {
      tmp = this.jh_1;
    } else {
      // Inline function 'kotlin.let' call
      var y = yearOf(day);
      // Inline function 'kotlin.collections.map' call
      var this_0 = numberRangeToNumber(y - 1 | 0, y + 1 | 0);
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
      var inductionVariable = this_0.x9_1;
      var last = this_0.y9_1;
      if (inductionVariable <= last)
        do {
          var item = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var it = item;
          var tmp$ret$4 = dayOf(it, this.ih_1 / 100 | 0, this.ih_1 % 100 | 0);
          destination.e(tmp$ret$4);
        }
         while (!(item === last));
      tmp = destination;
    }
    return tmp;
  };
  protoOf(Feast).mh = function (land) {
    var tmp;
    if (this.kh_1.h1('*')) {
      tmp = true;
    } else {
      var tmp_0;
      if (land == null) {
        tmp_0 = null;
      } else {
        // Inline function 'kotlin.text.uppercase' call
        // Inline function 'kotlin.js.asDynamic' call
        tmp_0 = land.toUpperCase();
      }
      var tmp1_elvis_lhs = tmp_0;
      tmp = this.kh_1.h1(tmp1_elvis_lhs == null ? '?' : tmp1_elvis_lhs);
    }
    return tmp;
  };
  function Festivals$feasts$lambda(it) {
    // Inline function 'kotlin.text.trim' call
    return toString_1(trim(isCharSequence(it) ? it : THROW_CCE()));
  }
  function Festivals$feasts$lambda_0(it) {
    var tmp;
    // Inline function 'kotlin.text.isNotEmpty' call
    if (charSequenceLength(it) > 0) {
      tmp = !(charCodeAt(it, 0) === _Char___init__impl__6a9atx(35));
    } else {
      tmp = false;
    }
    return tmp;
  }
  function Festivals$feasts$lambda_1(l) {
    // Inline function 'kotlin.collections.map' call
    var this_0 = split(l, charArrayOf([_Char___init__impl__6a9atx(59)]));
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.f();
    while (_iterator__ex2g4s.g()) {
      var item = _iterator__ex2g4s.h();
      // Inline function 'kotlin.text.trim' call
      var tmp$ret$2 = toString_1(trim(isCharSequence(item) ? item : THROW_CCE()));
      destination.e(tmp$ret$2);
    }
    var p = destination;
    var d = split(p.n(4), charArrayOf([_Char___init__impl__6a9atx(32)]));
    var tmp = p.n(0);
    var tmp_0 = p.n(1) === '1';
    var tmp_1 = toInt(p.n(2));
    var tmp_2 = toInt(p.n(3));
    var tmp_3 = contains(d.n(0), _Char___init__impl__6a9atx(45)) ? toInt(replace(d.n(0), '-', '')) : 0;
    var tmp_4;
    if (contains(d.n(0), _Char___init__impl__6a9atx(45))) {
      tmp_4 = emptyList();
    } else {
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(d, 10));
      var _iterator__ex2g4s_0 = d.f();
      while (_iterator__ex2g4s_0.g()) {
        var item_0 = _iterator__ex2g4s_0.h();
        // Inline function 'kotlin.let' call
        var n = toInt(item_0);
        var tmp$ret$6 = dayOf(n / 10000 | 0, (n / 100 | 0) % 100 | 0, n % 100 | 0);
        destination_0.e(tmp$ret$6);
      }
      tmp_4 = destination_0;
    }
    return new Feast(tmp, tmp_0, tmp_1, tmp_2, tmp_3, tmp_4, toSet(split(p.n(5), charArrayOf([_Char___init__impl__6a9atx(32)]))));
  }
  function Festivals(table) {
    var tmp = this;
    var tmp_0 = lineSequence(table);
    var tmp_1 = map(tmp_0, Festivals$feasts$lambda);
    var tmp_2 = filter(tmp_1, Festivals$feasts$lambda_0);
    tmp.nh_1 = toList_0(map(tmp_2, Festivals$feasts$lambda_1));
  }
  protoOf(Festivals).oh = function (day, land) {
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = this.nh_1;
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.f();
    while (_iterator__ex2g4s.g()) {
      var element = _iterator__ex2g4s.h();
      if (element.mh(land)) {
        destination.e(element);
      }
    }
    var here = destination;
    // Inline function 'kotlin.collections.flatMap' call
    // Inline function 'kotlin.collections.flatMapTo' call
    var destination_0 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_0 = here.f();
    while (_iterator__ex2g4s_0.g()) {
      var element_0 = _iterator__ex2g4s_0.h();
      // Inline function 'kotlin.collections.filter' call
      var tmp0_0 = element_0.lh(day);
      // Inline function 'kotlin.collections.filterTo' call
      var destination_1 = ArrayList_init_$Create$();
      var _iterator__ex2g4s_1 = tmp0_0.f();
      while (_iterator__ex2g4s_1.g()) {
        var element_1 = _iterator__ex2g4s_1.h();
        var containsLower = element_1 - element_0.gh_1 | 0;
        if (day <= (element_1 + element_0.hh_1 | 0) ? containsLower <= day : false) {
          destination_1.e(element_1);
        }
      }
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination_1, 10));
      var _iterator__ex2g4s_2 = destination_1.f();
      while (_iterator__ex2g4s_2.g()) {
        var item = _iterator__ex2g4s_2.h();
        var tmp$ret$11 = to(element_0, item);
        destination_2.e(tmp$ret$11);
      }
      var list = destination_2;
      addAll(destination_0, list);
    }
    var open = destination_0;
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_3 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_3 = open.f();
    while (_iterator__ex2g4s_3.g()) {
      var element_2 = _iterator__ex2g4s_3.h();
      if (!element_2.xa_1.fh_1) {
        destination_3.e(element_2);
      }
    }
    // Inline function 'kotlin.collections.ifEmpty' call
    var tmp;
    if (destination_3.p()) {
      tmp = open;
    } else {
      tmp = destination_3;
    }
    var strong = tmp;
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_4 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_4 = here.f();
    while (_iterator__ex2g4s_4.g()) {
      var element_3 = _iterator__ex2g4s_4.h();
      if (!element_3.fh_1) {
        destination_4.e(element_3);
      }
    }
    // Inline function 'kotlin.collections.flatMap' call
    // Inline function 'kotlin.collections.flatMapTo' call
    var destination_5 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_5 = destination_4.f();
    while (_iterator__ex2g4s_5.g()) {
      var element_4 = _iterator__ex2g4s_5.h();
      var list_0 = element_4.lh(day);
      addAll(destination_5, list_0);
    }
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_6 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_6 = destination_5.f();
    while (_iterator__ex2g4s_6.g()) {
      var element_5 = _iterator__ex2g4s_6.h();
      if (element_5 <= day) {
        destination_6.e(element_5);
      }
    }
    var last = maxOrNull(destination_6);
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_7 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_7 = strong.f();
    while (_iterator__ex2g4s_7.g()) {
      var element_6 = _iterator__ex2g4s_7.h();
      if (element_6.ya_1 > day || last == null || element_6.ya_1 >= last) {
        destination_7.e(element_6);
      }
    }
    var tmp$ret$29;
    $l$block_0: {
      // Inline function 'kotlin.collections.minByOrNull' call
      var iterator = destination_7.f();
      if (!iterator.g()) {
        tmp$ret$29 = null;
        break $l$block_0;
      }
      var minElem = iterator.h();
      if (!iterator.g()) {
        tmp$ret$29 = minElem;
        break $l$block_0;
      }
      var it = minElem;
      var minValue = abs_0(it.ya_1 - day | 0);
      do {
        var e = iterator.h();
        var v = abs_0(e.ya_1 - day | 0);
        if (compareTo_0(minValue, v) > 0) {
          minElem = e;
          minValue = v;
        }
      }
       while (iterator.g());
      tmp$ret$29 = minElem;
    }
    var tmp0_safe_receiver = tmp$ret$29;
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.xa_1;
    return tmp1_safe_receiver == null ? null : tmp1_safe_receiver.eh_1;
  };
  function made($this, id) {
    switch (id) {
      case 'christmas':
        return new Fest('fir', 15026253, 11020848, 'feast_christmas');
      case 'christmas-east':
        return new Fest('candle', 3895256, 2378396, 'feast_christmas');
      case 'new-year':
        return new Fest('hat', 9265126, 6043056, 'feast_new_year');
      case 'tet-vn':
        return new Fest('tet', 14693434, 10821156, 'feast_lunar');
      case 'lunar-cn':
        return new Fest('lantern', 14693434, 10821156, 'feast_lunar');
      case 'seollal-kr':
        return new Fest('kite', 3112920, 1791388, 'feast_lunar');
      case 'carnival':
        return new Fest('drum', 16747051, 12737036, 'feast_carnival');
      case 'valentine':
        return new Fest('heart', 16734858, 12857438, 'feast_valentine');
      case 'eid-fitr':
        return new Fest('fanous', 2271364, 1339482, 'feast_eid');
      case 'eid-adha':
        return new Fest('fanous_blue', 4161504, 2379944, 'feast_eid');
      case 'holi':
        return new Fest('powder', 16727434, 12066400, 'feast_holi');
      case 'nowruz-ir':
      case 'nowruz':
        return new Fest('sabzeh', 2275528, 1408652, 'feast_nowruz');
      case 'easter':
        return new Fest('egg', 10124266, 7032000, 'feast_easter');
      case 'easter-east':
        return new Fest('egg_red', 14693434, 10821156, 'feast_easter');
      case 'songkran':
        return new Fest('bucket', 1620192, 949408, 'feast_songkran');
      case 'khmer-lao-new-year':
        return new Fest('bucket', 1620192, 949408, 'feast_new_year');
      case 'mid-autumn':
        return new Fest('starlamp', 16751147, 12739596, 'feast_autumn');
      case 'mid-autumn-kr':
        return new Fest('songpyeon', 16751147, 12739596, 'feast_autumn');
      case 'diwali':
        return new Fest('diya', 16751130, 12738572, 'feast_diwali');
      case 'halloween':
        return new Fest('jack', 16747051, 12736012, 'feast_halloween');
      case 'day-of-the-dead':
        return new Fest('marigold', 16751130, 12738572, 'feast_dead');
      case 'thanksgiving-us':
      case 'thanksgiving-ca':
        return new Fest('pumpkin', 15237162, 11556364, 'feast_thanks');
      case 'season-snow':
        return new Fest('', 4161504, 2379944, '');
      case 'season-blossom':
        return new Fest('', 15230618, 11550320, '');
      case 'season-sun':
        return new Fest('', 1620192, 949408, '');
      case 'season-leaves':
        return new Fest('', 15237162, 11556364, '');
      default:
        return null;
    }
  }
  function Companion_13() {
  }
  protoOf(Companion_13).ph = function (id, on) {
    var tmp;
    if (!on || id == null) {
      tmp = null;
    } else {
      var tmp0_safe_receiver = made(this, id);
      var tmp_0;
      if (tmp0_safe_receiver == null) {
        tmp_0 = null;
      } else {
        // Inline function 'kotlin.also' call
        var tmp_1 = tmp0_safe_receiver;
        var tmp0_safe_receiver_0 = feast(id);
        var tmp1_elvis_lhs = tmp0_safe_receiver_0 == null ? null : tmp0_safe_receiver_0.xi_1;
        var tmp_2;
        if (tmp1_elvis_lhs == null) {
          // Inline function 'kotlin.intArrayOf' call
          tmp_2 = new Int32Array([]);
        } else {
          tmp_2 = tmp1_elvis_lhs;
        }
        tmp_1.gj_1 = tmp_2;
        tmp_0 = tmp0_safe_receiver;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  var Companion_instance_13;
  function Companion_getInstance_13() {
    return Companion_instance_13;
  }
  function Fest(art, face, lip, hello) {
    this.cj_1 = art;
    this.dj_1 = face;
    this.ej_1 = lip;
    this.fj_1 = hello;
    var tmp = this;
    // Inline function 'kotlin.intArrayOf' call
    tmp.gj_1 = new Int32Array([]);
  }
  function yearOf(day) {
    var y = 1970 + (day / 366 | 0) | 0;
    while (dayOf(y + 1 | 0, 1, 1) <= day) {
      y = y + 1 | 0;
    }
    return y;
  }
  function dayOf(year, month, day) {
    var y = month <= 2 ? year - 1 | 0 : year;
    var era = y / 400 | 0;
    var yoe = y - imul(era, 400) | 0;
    return ((((((imul(era, 146097) + imul(yoe, 365) | 0) + (yoe / 4 | 0) | 0) - (yoe / 100 | 0) | 0) + ((imul(153, month + (month > 2 ? -3 : 9) | 0) + 2 | 0) / 5 | 0) | 0) + day | 0) - 1 | 0) - 719468 | 0;
  }
  function book($this, m) {
    // Inline function 'kotlin.collections.getOrPut' call
    var this_0 = $this.nj_1;
    var value = this_0.o1(m);
    var tmp;
    if (value == null) {
      var answer = new Book($this.hj_1(m.al_1 + '.bin'));
      this_0.i3(m, answer);
      tmp = answer;
    } else {
      tmp = value;
    }
    return tmp;
  }
  function index($this, m, n) {
    var t = $this.bl(m);
    var tmp;
    if (n <= t) {
      tmp = n - 1 | 0;
    } else {
      var from = t / 3 | 0;
      tmp = from + (((n - t | 0) - 1 | 0) % (t - from | 0) | 0) | 0;
    }
    return tmp;
  }
  function open($this, m, n) {
    return new Siege(book($this, m).gl(index($this, m, n)), m.hl());
  }
  function present($this, cut) {
    cut = cut === VOID ? true : cut;
    $this.mj_1 = $this.lj_1;
    $this.il();
    var tmp0_safe_receiver = $this.rj_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      $this.kj_1.hp(tmp0_safe_receiver, $this.jj_1.kl($this.pj_1, $this.qj_1), cut);
    }
  }
  function same($this, f, s) {
    var tmp0_safe_receiver = getOrNull_0(f, 2);
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : split(tmp0_safe_receiver, charArrayOf([_Char___init__impl__6a9atx(46)]));
    var tmp2_safe_receiver = tmp1_safe_receiver == null ? null : getOrNull_0(tmp1_safe_receiver, 3);
    return (tmp2_safe_receiver == null ? null : toIntOrNull(tmp2_safe_receiver)) === s.lb_1.ip();
  }
  function clear($this) {
    var s = $this.rj_1;
    if ($this.oj_1.equals(Phase_PLAY_getInstance()) && !(s == null) && s.ub_1 === 0 && $this.sj_1.p() && $this.tj_1 === 0 && $this.uj_1 === 0 && $this.vj_1 === 0) {
      var tmp0_safe_receiver = $this.wj_1;
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        $this.jj_1.jp(tmp0_safe_receiver, 1);
      }
      if (s.bc_1 > 0) {
        $this.jj_1.jp(Tool_SHIELD_getInstance(), 1);
      }
      if (s.cc_1 > 0) {
        $this.jj_1.jp(Tool_BRAKE_getInstance(), 1);
      }
    }
    $this.ek_1 = $this.ek_1 + 1 | 0;
    $this.sj_1.o2();
    $this.wj_1 = null;
    $this.xj_1 = null;
    $this.bk_1 = Note_NONE_getInstance();
    $this.fk_1 = 0.0;
    $this.yj_1 = 0;
    $this.zj_1 = 0;
    $this.ak_1 = false;
    $this.kk_1 = false;
    $this.hk_1 = 3;
    $this.lk_1 = 0.8;
    $this.kj_1.dm_1 = false;
    $this.kj_1.fm_1 = false;
    $this.qk_1 = false;
    $this.uk_1 = null;
    $this.rk_1 = false;
  }
  function book_0($this) {
    var tmp0_elvis_lhs = $this.rj_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var s = tmp;
    var tmp_0;
    if ($this.oj_1.equals(Phase_PLAY_getInstance())) {
      var tmp_1;
      if (s.dd()) {
        tmp_1 = s;
      } else {
        // Inline function 'kotlin.also' call
        var this_0 = s.dh();
        settle(this_0);
        tmp_1 = this_0;
      }
      tmp_0 = tmp_1.ed();
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      win($this);
    }
  }
  function aim($this, x, y) {
    $this.sk_1 = x;
    $this.tk_1 = y;
    $this.kj_1.dm_1 = y < $this.kj_1.kp();
    if ($this.kj_1.dm_1) {
      $this.kj_1.lp(x, y);
    }
  }
  function shoot($this) {
    var tmp0_elvis_lhs = $this.uk_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var p = tmp;
    var tmp1_elvis_lhs = $this.rj_1;
    var tmp_0;
    if (tmp1_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp_0 = tmp1_elvis_lhs;
    }
    var s = tmp_0;
    if (s.tb_1 === 0 || s.ed() || s.dc_1) {
      $this.uk_1 = null;
      return Unit_instance;
    }
    if (!s.mp())
      return Unit_instance;
    $this.uk_1 = null;
    praise($this, s, true);
    var was = s.dh();
    $this.kj_1.np(p[0] / 100.0, p[1] / 100.0, p[2] / 100.0);
    if (!Bots_instance.xg(s, p))
      return Unit_instance;
    keep($this, was);
    $this.wj_1 = null;
    $this.gk_1 = s.gc_1;
    $this.hk_1 = 0;
    if (s.bc_1 > 0 && was.bc_1 > 0) {
      s.bc_1 = s.bc_1 - 1 | 0;
    }
    $this.fk_1 = 0.0;
    $this.kj_1.fm_1 = false;
    if (s.tb_1 === 1 && s.gc_1 > 0 && $this.qj_1 > 3) {
      say($this, Note_LAST_getInstance());
    }
    $this.op();
    $this.pp();
  }
  function keep($this, was) {
    $this.sj_1.i8(was);
    if ($this.sj_1.d8_1 > 5) {
      $this.sj_1.j8();
    }
  }
  function say($this, n, v) {
    v = v === VOID ? 0 : v;
    $this.bk_1 = n;
    $this.ck_1 = v;
    $this.dk_1 = $this.dk_1 + 1 | 0;
    $this.pp();
  }
  function praise($this, s, quiet) {
    var n = $this.gk_1 - s.gc_1 | 0;
    var whole = s.fc_1;
    var tmp;
    // Inline function 'kotlin.math.max' call
    var b = whole / 2 | 0;
    if (n >= Math.max(6, b)) {
      tmp = 3;
    } else {
      // Inline function 'kotlin.math.max' call
      var b_0 = whole / 3 | 0;
      if (n >= Math.max(5, b_0)) {
        tmp = 2;
      } else {
        // Inline function 'kotlin.math.max' call
        var b_1 = whole / 5 | 0;
        if (n >= Math.max(4, b_1)) {
          tmp = 1;
        } else {
          tmp = 0;
        }
      }
    }
    var r = tmp;
    if (r > $this.hk_1 && (quiet || r === 3)) {
      $this.hk_1 = r;
      say($this, get_entries().n(r), n);
    }
  }
  function active($this) {
    var tmp0_elvis_lhs = $this.rj_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var s = tmp;
    var tmp1_elvis_lhs = $this.wj_1;
    return tmp1_elvis_lhs == null ? s.bc_1 > 0 ? Tool_SHIELD_getInstance() : s.cc_1 > 0 ? Tool_BRAKE_getInstance() : null : tmp1_elvis_lhs;
  }
  function offer($this, t) {
    $this.xj_1 = t;
    $this.pp();
  }
  function tick($this, dt) {
    var tmp0_elvis_lhs = $this.rj_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var s = tmp;
    var c = s.ob_1;
    var inductionVariable = 0;
    var last = c.rp_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        $this.ij_1.zp(c.sp_1[i], c.xp_1[i], c.yp_1[i]);
      }
       while (inductionVariable < last);
    if (!$this.oj_1.equals(Phase_PLAY_getInstance()))
      return Unit_instance;
    $this.lk_1 = $this.lk_1 - dt;
    if (c.rp_1 > 0 && !(s.gc_1 === $this.xk_1)) {
      $this.pp();
    }
    if (!(s.gc_1 === $this.ik_1)) {
      $this.ik_1 = s.gc_1;
      $this.jk_1 = 0.0;
    } else
      $this.jk_1 = $this.jk_1 + dt;
    if (s.ed()) {
      praise($this, s, true);
      if ($this.fk_1 === 0.0) {
        $this.kj_1.aq();
      }
      $this.fk_1 = $this.fk_1 + dt;
      if ($this.fk_1 > 0.9) {
        win($this);
      }
      return Unit_instance;
    }
    if (s.cq()) {
      $this.fk_1 = $this.fk_1 + dt;
      if ($this.fk_1 > 0.35 && $this.xj_1 == null) {
        $this.oj_1 = Phase_STUCK_getInstance();
        $this.bq();
        $this.ij_1.zp(Cue_STUCK_getInstance(), -1, 0.0);
        $this.op();
        $this.pp();
      }
      return Unit_instance;
    }
    $this.fk_1 = 0.0;
    if ($this.rk_1 && $this.kj_1.dm_1) {
      $this.kj_1.lp($this.sk_1, $this.tk_1);
    }
    if (!($this.uk_1 == null)) {
      shoot($this);
    }
    praise($this, s, s.dd() || $this.jk_1 > 0.3);
    if ($this.lk_1 > 0.0 || !s.mp())
      return Unit_instance;
    if ($this.ok_1) {
      $this.lk_1 = $this.pk_1;
      var was = s.dh();
      Bots_instance.zg(s, $this.mk_1);
      keep($this, was);
      $this.gk_1 = s.gc_1;
      $this.pp();
    } else if ($this.nk_1) {
      if (!s.dd() || $this.kk_1)
        return Unit_instance;
      think($this, 6, Game$tick$lambda($this));
    } else if ($this.qj_1 === 1 && s.ub_1 === 0 && !$this.qk_1 && !$this.kj_1.fm_1 && !$this.kk_1) {
      think($this, 5, Game$tick$lambda_0($this));
    }
  }
  function think($this, ideas, then) {
    var tmp0_elvis_lhs = $this.rj_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var s = tmp;
    if (Bots_instance.ah(s)) {
      $this.pp();
    }
    var e = $this.ek_1;
    var q = s.dh();
    var r = Random_0($this.mk_1.q8());
    $this.kk_1 = true;
    var tmp_0 = Game$think$lambda(q, r, ideas);
    $this.ij_1.dq(tmp_0, Game$think$lambda_0(e, $this, then));
  }
  function aimAuto($this, p) {
    var containsArg = p[0];
    if (-700 <= containsArg ? containsArg <= 700 : false) {
      $this.uk_1 = p;
      $this.lk_1 = $this.pk_1;
      shoot($this);
    }
  }
  function win($this, given) {
    given = given === VOID ? 0 : given;
    var tmp0_elvis_lhs = $this.rj_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var s = tmp;
    var spare = s.tb_1;
    $this.oj_1 = Phase_WON_getInstance();
    $this.bq();
    $this.yj_1 = given > 0 ? given : $this.vj_1 > 0 ? 1 : imul(spare, 4) >= s.lb_1.rg_1 ? 3 : spare >= 1 ? 2 : 1;
    var h = $this.eq($this.pj_1, $this.qj_1);
    var tmp_0 = $this;
    // Inline function 'kotlin.intArrayOf' call
    tmp_0.zj_1 = (new Int32Array([20, 35, 60]))[h] + ($this.vj_1 === 0 ? imul(coerceAtMost(spare, 9), 2) : 0) | 0;
    var _receiver__tnumb7 = $this.jj_1;
    _receiver__tnumb7.gq(_receiver__tnumb7.fq() + $this.zj_1 | 0);
    $this.jj_1.hq($this.pj_1, $this.qj_1, $this.yj_1, $this.bl($this.pj_1));
    $this.jj_1.iq(null);
    $this.wj_1 = null;
    $this.kj_1.fm_1 = false;
    $this.ij_1.zp(Cue_WIN_getInstance(), -1, $this.yj_1);
    $this.pp();
  }
  function Companion_14() {
    this.jq_1 = 5;
    this.kq_1 = 3;
  }
  var Companion_instance_14;
  function Companion_getInstance_14() {
    return Companion_instance_14;
  }
  function Game$scene$lambda(this$0) {
    return function (it) {
      return this$0.hj_1('mesh/' + it + '.bin');
    };
  }
  function Game$tick$ref(p0) {
    return constructCallableReference(function (p0_0) {
      var tmp0 = p0;
      tick(tmp0, p0_0);
      return Unit_instance;
    }, 1, 0, 0, 'tick', [p0]);
  }
  function Game$tick$lambda(this$0) {
    return function (p) {
      aimAuto(this$0, p);
      return Unit_instance;
    };
  }
  function Game$tick$lambda_0(this$0) {
    return function (p) {
      this$0.kj_1.gm_1[0] = p[0] / 100.0;
      this$0.kj_1.gm_1[1] = p[1] / 100.0;
      this$0.kj_1.gm_1[2] = p[2] / 100.0;
      this$0.kj_1.fm_1 = true;
      return Unit_instance;
    };
  }
  function Game$think$lambda($q, $r, $ideas) {
    return function () {
      return Bots_instance.ch($q, $r, $ideas, 0.05);
    };
  }
  function Game$think$lambda_0($e, this$0, $then) {
    return function (p) {
      var tmp;
      if ($e === this$0.ek_1) {
        this$0.kk_1 = false;
        tmp = this$0.oj_1.equals(Phase_PLAY_getInstance()) && !this$0.qk_1 ? $then(p) : void 0;
      }
      return Unit_instance;
    };
  }
  function Game(vault, file, gpu, host) {
    this.hj_1 = file;
    this.ij_1 = host;
    this.jj_1 = new Save(vault);
    var tmp = this;
    var tmp_0 = Game$scene$lambda(this);
    tmp.kj_1 = new Scene(gpu, tmp_0, Game$tick$ref(this));
    this.lj_1 = null;
    this.mj_1 = null;
    this.nj_1 = HashMap_init_$Create$();
    this.oj_1 = Phase_HOME_getInstance();
    this.pj_1 = Mode_TOWER_getInstance();
    this.qj_1 = 1;
    this.rj_1 = null;
    this.sj_1 = ArrayDeque_init_$Create$();
    this.tj_1 = 0;
    this.uj_1 = 0;
    this.vj_1 = 0;
    this.wj_1 = null;
    this.xj_1 = null;
    this.yj_1 = 0;
    this.zj_1 = 0;
    this.ak_1 = false;
    this.bk_1 = Note_NONE_getInstance();
    this.ck_1 = 0;
    this.dk_1 = 0;
    this.ek_1 = 0;
    this.fk_1 = 0.0;
    this.gk_1 = 0;
    this.hk_1 = 3;
    this.ik_1 = 0;
    this.jk_1 = 0.0;
    this.kk_1 = false;
    this.lk_1 = 0.0;
    this.mk_1 = Random_0(77);
    this.nk_1 = false;
    this.ok_1 = false;
    this.pk_1 = 0.5;
    this.qk_1 = false;
    this.rk_1 = false;
    this.sk_1 = 0.0;
    this.tk_1 = 0.0;
    this.uk_1 = null;
    this.vk_1 = null;
    this.wk_1 = false;
    this.xk_1 = -1;
  }
  protoOf(Game).il = function () {
    if (this.oj_1.equals(Phase_HOME_getInstance()))
      this.mj_1 = this.lj_1;
    this.kj_1.bm_1 = this.jj_1.lq('shapes', false);
    this.kj_1.nq(this.jj_1.mq() ? this.mj_1 : null);
    this.kj_1.oq(this.jj_1.kl(this.pj_1, this.qj_1));
  };
  protoOf(Game).pq = function (x) {
    if (this.lj_1 == x)
      return Unit_instance;
    this.lj_1 = x;
    if (this.oj_1.equals(Phase_HOME_getInstance())) {
      this.il();
    }
  };
  protoOf(Game).bl = function (m) {
    return book(this, m).el_1;
  };
  protoOf(Game).eq = function (m, n) {
    return book(this, m).qq(index(this, m, n));
  };
  protoOf(Game).rq = function (m) {
    this.sq();
    clear(this);
    this.oj_1 = Phase_HOME_getInstance();
    this.pj_1 = m;
    this.jj_1.tq(m);
    this.qj_1 = this.jj_1.uq(m);
    this.kj_1.hm_1 = true;
    var r = this.vq();
    var tmp = this;
    // Inline function 'kotlin.also' call
    var this_0 = open(this, m, this.qj_1);
    var tmp_0;
    if (equals(r == null ? null : r.xa_1, m)) {
      tmp_0 = r.ya_1 === this.qj_1;
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      var tmp0_safe_receiver = this.jj_1.wq();
      var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : split(tmp0_safe_receiver, charArrayOf([_Char___init__impl__6a9atx(58)]));
      if (tmp1_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        if (same(this, tmp1_safe_receiver, this_0)) {
          var tmp0_safe_receiver_0 = getOrNull_0(tmp1_safe_receiver, 3);
          if (tmp0_safe_receiver_0 == null)
            null;
          else {
            // Inline function 'kotlin.let' call
            this_0.xq(tmp0_safe_receiver_0);
          }
        }
      }
    }
    tmp.rj_1 = this_0;
    present(this);
    this.pp();
  };
  protoOf(Game).yq = function (m, $super) {
    m = m === VOID ? this.jj_1.zq() : m;
    var tmp;
    if ($super === VOID) {
      this.rq(m);
      tmp = Unit_instance;
    } else {
      tmp = $super.rq.call(this, m);
    }
    return tmp;
  };
  protoOf(Game).vq = function () {
    var tmp0_safe_receiver = this.jj_1.wq();
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : split(tmp0_safe_receiver, charArrayOf([_Char___init__impl__6a9atx(58)]));
    var tmp;
    if (tmp1_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      var tmp0 = get_entries_0();
      var tmp$ret$2;
      $l$block: {
        // Inline function 'kotlin.collections.firstOrNull' call
        var _iterator__ex2g4s = tmp0.f();
        while (_iterator__ex2g4s.g()) {
          var element = _iterator__ex2g4s.h();
          if (element.q1_1 === tmp1_safe_receiver.n(0)) {
            tmp$ret$2 = element;
            break $l$block;
          }
        }
        tmp$ret$2 = null;
      }
      var tmp0_safe_receiver_0 = tmp$ret$2;
      var tmp_0;
      if (tmp0_safe_receiver_0 == null) {
        tmp_0 = null;
      } else {
        // Inline function 'kotlin.let' call
        var tmp0_safe_receiver_1 = getOrNull_0(tmp1_safe_receiver, 1);
        var tmp1_safe_receiver_0 = tmp0_safe_receiver_1 == null ? null : toIntOrNull(tmp0_safe_receiver_1);
        var tmp_1;
        if (tmp1_safe_receiver_0 == null) {
          tmp_1 = null;
        } else {
          // Inline function 'kotlin.let' call
          tmp_1 = to(tmp0_safe_receiver_0, tmp1_safe_receiver_0);
        }
        tmp_0 = tmp_1;
      }
      tmp = tmp_0;
    }
    return tmp;
  };
  protoOf(Game).ar = function () {
    var kept = this.jj_1.wq();
    var tmp1_elvis_lhs = kept == null ? null : split(kept, charArrayOf([_Char___init__impl__6a9atx(58)]));
    var tmp;
    if (tmp1_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp1_elvis_lhs;
    }
    var f = tmp;
    var tmp0 = get_entries_0();
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.f();
      while (_iterator__ex2g4s.g()) {
        var element = _iterator__ex2g4s.h();
        if (element.q1_1 === f.n(0)) {
          tmp$ret$0 = element;
          break $l$block;
        }
      }
      tmp$ret$0 = null;
    }
    var tmp2_elvis_lhs = tmp$ret$0;
    var tmp_0;
    if (tmp2_elvis_lhs == null) {
      return false;
    } else {
      tmp_0 = tmp2_elvis_lhs;
    }
    var m = tmp_0;
    var tmp3_safe_receiver = getOrNull_0(f, 1);
    var tmp4_elvis_lhs = tmp3_safe_receiver == null ? null : toIntOrNull(tmp3_safe_receiver);
    var tmp_1;
    if (tmp4_elvis_lhs == null) {
      return false;
    } else {
      tmp_1 = tmp4_elvis_lhs;
    }
    var n = tmp_1;
    this.br(m, n);
    var s = ensureNotNull(this.rj_1);
    if (!same(this, f, s) || (f.i() > 3 && !s.xq(f.n(3)))) {
      this.br(m, n);
      return true;
    }
    var tmp5_safe_receiver = getOrNull_0(f, 2);
    var tmp6_safe_receiver = tmp5_safe_receiver == null ? null : split(tmp5_safe_receiver, charArrayOf([_Char___init__impl__6a9atx(46)]));
    var tmp_2;
    if (tmp6_safe_receiver == null) {
      tmp_2 = null;
    } else {
      // Inline function 'kotlin.collections.map' call
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(tmp6_safe_receiver, 10));
      var _iterator__ex2g4s_0 = tmp6_safe_receiver.f();
      while (_iterator__ex2g4s_0.g()) {
        var item = _iterator__ex2g4s_0.h();
        var tmp0_elvis_lhs = toIntOrNull(item);
        var tmp$ret$4 = tmp0_elvis_lhs == null ? 0 : tmp0_elvis_lhs;
        destination.e(tmp$ret$4);
      }
      tmp_2 = destination;
    }
    var tmp7_safe_receiver = tmp_2;
    if (tmp7_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      var tmp_3 = this;
      // Inline function 'kotlin.collections.getOrElse' call
      var tmp_4;
      if (0 <= 0 ? 0 < tmp7_safe_receiver.i() : false) {
        tmp_4 = tmp7_safe_receiver.n(0);
      } else {
        tmp_4 = 0;
      }
      tmp_3.tj_1 = tmp_4;
      var tmp_5 = this;
      // Inline function 'kotlin.collections.getOrElse' call
      var tmp_6;
      if (0 <= 1 ? 1 < tmp7_safe_receiver.i() : false) {
        tmp_6 = tmp7_safe_receiver.n(1);
      } else {
        tmp_6 = 0;
      }
      tmp_5.uj_1 = tmp_6;
      var tmp_7 = this;
      // Inline function 'kotlin.collections.getOrElse' call
      var tmp_8;
      if (0 <= 2 ? 2 < tmp7_safe_receiver.i() : false) {
        tmp_8 = tmp7_safe_receiver.n(2);
      } else {
        tmp_8 = 0;
      }
      tmp_7.vj_1 = tmp_8;
    }
    if (f.i() > 4) {
      // Inline function 'kotlin.let' call
      var it = open(this, m, n);
      if (it.xq(f.n(4))) {
        this.sj_1.i8(it);
      }
    }
    var tmp_9 = this;
    var tmp0_0 = get_tools(this.pj_1);
    var tmp$ret$15;
    $l$block_0: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s_1 = tmp0_0.f();
      while (_iterator__ex2g4s_1.g()) {
        var element_0 = _iterator__ex2g4s_1.h();
        if (!(get_shot(element_0) == null) && equals(get_shot(element_0), s.yb_1)) {
          tmp$ret$15 = element_0;
          break $l$block_0;
        }
      }
      tmp$ret$15 = null;
    }
    tmp_9.wj_1 = tmp$ret$15;
    this.gk_1 = s.gc_1;
    this.jj_1.iq(kept);
    this.pp();
    return true;
  };
  protoOf(Game).br = function (m, n) {
    clear(this);
    this.pj_1 = m;
    this.qj_1 = n;
    this.jj_1.tq(m);
    this.jj_1.cr(m, n);
    this.oj_1 = Phase_PLAY_getInstance();
    this.tj_1 = 0;
    this.uj_1 = 0;
    this.vj_1 = 0;
    this.kj_1.hm_1 = false;
    this.rj_1 = open(this, m, n);
    this.gk_1 = ensureNotNull(this.rj_1).gc_1;
    present(this);
    if (equals(this.vq(), to(m, n))) {
      this.jj_1.iq(null);
    }
    this.pp();
  };
  protoOf(Game).dr = function () {
    book_0(this);
    this.br(this.pj_1, this.qj_1);
  };
  protoOf(Game).op = function () {
    if (!this.oj_1.equals(Phase_PLAY_getInstance()) && !this.oj_1.equals(Phase_STUCK_getInstance()))
      return Unit_instance;
    var tmp0_elvis_lhs = this.rj_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var s = tmp;
    if (s.ub_1 === 0 && this.sj_1.p() && this.uj_1 === 0 && this.vj_1 === 0)
      return Unit_instance;
    var tmp_0;
    if (s.dd()) {
      tmp_0 = s;
    } else {
      // Inline function 'kotlin.also' call
      var this_0 = s.dh();
      settle(this_0);
      tmp_0 = this_0;
    }
    var t = tmp_0;
    var tmp_1 = this.pj_1.q1_1 + ':' + this.qj_1 + ':' + this.tj_1 + '.' + this.uj_1 + '.' + this.vj_1 + '.' + s.lb_1.ip() + ':' + t.er();
    var tmp1_safe_receiver = this.sj_1.g8();
    var tmp_2;
    if (tmp1_safe_receiver == null) {
      tmp_2 = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp_2 = ':' + tmp1_safe_receiver.er();
    }
    var tmp2_elvis_lhs = tmp_2;
    this.jj_1.iq(tmp_1 + (tmp2_elvis_lhs == null ? '' : tmp2_elvis_lhs));
  };
  protoOf(Game).sq = function () {
    book_0(this);
    this.op();
  };
  protoOf(Game).fr = function () {
    this.uj_1 = this.uj_1 + 1 | 0;
    this.op();
  };
  protoOf(Game).gr = function () {
    this.bq();
    this.vk_1 = new ValueTimeMark(Monotonic_instance.i7());
  };
  protoOf(Game).hr = function (x, y) {
    var tmp0_safe_receiver = this.vk_1;
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = compare(_Duration___get_inWholeMilliseconds__impl__msfiry(tmp0_safe_receiver.gb()), new Long(320, 0)) < 0;
    }
    if (tmp === true)
      return Unit_instance;
    this.vk_1 = null;
    if (!this.oj_1.equals(Phase_PLAY_getInstance()) || !(this.xj_1 == null))
      return Unit_instance;
    var tmp1_elvis_lhs = this.rj_1;
    var tmp_0;
    if (tmp1_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp_0 = tmp1_elvis_lhs;
    }
    var s = tmp_0;
    if (s.mb_1.equals(Rule_COLOR_getInstance()) && this.kj_1.ir(x, y)) {
      this.bh();
      return Unit_instance;
    }
    if (s.tb_1 === 0 || s.ed() || s.dc_1)
      return Unit_instance;
    this.qk_1 = true;
    this.rk_1 = true;
    this.kj_1.fm_1 = false;
    aim(this, x, y);
  };
  protoOf(Game).jr = function (x, y) {
    if (this.qk_1) {
      aim(this, x, y);
    }
  };
  protoOf(Game).kr = function () {
    if (!this.qk_1)
      return Unit_instance;
    var shot = this.kj_1.dm_1;
    this.bq();
    if (!this.oj_1.equals(Phase_PLAY_getInstance()) || !shot)
      return Unit_instance;
    var tmp = this;
    // Inline function 'kotlin.let' call
    var t = this.kj_1.em_1;
    var tmp_0 = 0;
    var tmp_1 = new Int32Array(3);
    while (tmp_0 < 3) {
      var tmp_2 = tmp_0;
      // Inline function 'kotlin.math.roundToInt' call
      var this_0 = t[tmp_2] * 100;
      tmp_1[tmp_2] = roundToInt(this_0);
      tmp_0 = tmp_0 + 1 | 0;
    }
    tmp.uk_1 = tmp_1;
    shoot(this);
  };
  protoOf(Game).bq = function () {
    this.qk_1 = false;
    this.rk_1 = false;
    this.kj_1.dm_1 = false;
  };
  protoOf(Game).lr = function (dx, dy) {
    if (!this.oj_1.equals(Phase_PLAY_getInstance()) || !(this.xj_1 == null))
      return Unit_instance;
    if (!this.qk_1) {
      var c = this.kj_1.mr(0.0, 1.2, 0.0);
      if (!this.wk_1) {
        this.sk_1 = c[0];
        this.tk_1 = c[1];
        this.wk_1 = true;
      }
      this.qk_1 = true;
    }
    aim(this, coerceIn(this.sk_1 + dx * this.kj_1.nr(), 0.0, this.kj_1.nr()), coerceIn(this.tk_1 + dy * this.kj_1.nr(), 0.0, this.kj_1.kp() - 2.0));
  };
  protoOf(Game).or = function () {
    return this.kr();
  };
  protoOf(Game).pr = function (x, y) {
    var tmp;
    if (this.oj_1.equals(Phase_PLAY_getInstance())) {
      var tmp0_safe_receiver = this.rj_1;
      var tmp_0;
      if (tmp0_safe_receiver == null) {
        tmp_0 = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp_0 = (tmp0_safe_receiver.mb_1.equals(Rule_COLOR_getInstance()) && this.kj_1.ir(x, y));
      }
      tmp = tmp_0 === true;
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(Game).bh = function () {
    var tmp0_elvis_lhs = this.rj_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var s = tmp;
    if (!this.oj_1.equals(Phase_PLAY_getInstance()))
      return false;
    if (!s.yb_1.equals(Shot_PLAIN_getInstance()) || !s.bh()) {
      this.ij_1.zp(Cue_REFUSE_getInstance(), -1, 0.0);
      return false;
    }
    this.pp();
    return true;
  };
  protoOf(Game).qr = function () {
    this.xj_1 = null;
    this.pp();
  };
  protoOf(Game).rr = function (t) {
    if (!this.oj_1.equals(Phase_PLAY_getInstance()) && !this.oj_1.equals(Phase_STUCK_getInstance()))
      return Unit_instance;
    var tmp0_elvis_lhs = this.rj_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var s = tmp;
    if (s.ed())
      return Unit_instance;
    this.bq();
    if (!(get_shot(t) == null) && equals(this.wj_1, t)) {
      this.wj_1 = null;
      s.yb_1 = Shot_PLAIN_getInstance();
      this.jj_1.jp(t, 1);
      this.ij_1.zp(Cue_SWAP_getInstance(), -1, 0.0);
      this.pp();
      return Unit_instance;
    }
    if (t.equals(Tool_UNDO_getInstance())) {
      if (this.sj_1.p())
        return Unit_instance;
    } else if (this.oj_1.equals(Phase_STUCK_getInstance()) || s.tb_1 === 0 || (t.equals(Tool_SHIELD_getInstance()) && s.bc_1 > 0) || (t.equals(Tool_BRAKE_getInstance()) && s.cc_1 > 0))
      return Unit_instance;
    if (this.jj_1.sr(t) <= 0) {
      offer(this, t);
      return Unit_instance;
    }
    switch (t.r1_1) {
      case 6:
        var was = this.sj_1.k8();
        this.rj_1 = was;
        var tmp_0 = this;
        var tmp0 = get_tools(this.pj_1);
        var tmp$ret$0;
        $l$block: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var _iterator__ex2g4s = tmp0.f();
          while (_iterator__ex2g4s.g()) {
            var element = _iterator__ex2g4s.h();
            if (!(get_shot(element) == null) && equals(get_shot(element), was.yb_1)) {
              tmp$ret$0 = element;
              break $l$block;
            }
          }
          tmp$ret$0 = null;
        }

        tmp_0.wj_1 = tmp$ret$0;
        this.tj_1 = this.tj_1 + 1 | 0;
        this.jj_1.jp(t, -1);
        this.gk_1 = was.gc_1;
        this.hk_1 = 3;
        this.fk_1 = 0.0;
        this.uk_1 = null;
        this.oj_1 = Phase_PLAY_getInstance();
        this.kj_1.hp(was, this.jj_1.kl(this.pj_1, this.qj_1), false);
        this.ij_1.zp(Cue_SWAP_getInstance(), -1, 1.0);
        this.op();
        this.pp();
        break;
      case 4:
        s.bc_1 = 3;
        this.jj_1.jp(t, -1);
        this.ij_1.zp(Cue_UNLOCK_getInstance(), -1, 0.0);
        this.pp();
        break;
      case 5:
        s.cc_1 = 3;
        this.jj_1.jp(t, -1);
        this.ij_1.zp(Cue_UNLOCK_getInstance(), -1, 0.0);
        this.pp();
        break;
      default:
        var tmp2_safe_receiver = this.wj_1;
        if (tmp2_safe_receiver == null)
          null;
        else {
          // Inline function 'kotlin.let' call
          this.jj_1.jp(tmp2_safe_receiver, 1);
        }

        this.wj_1 = t;
        s.yb_1 = ensureNotNull(get_shot(t));
        this.jj_1.jp(t, -1);
        this.ij_1.zp(Cue_LOAD_getInstance(), -1, 0.0);
        this.pp();
        break;
    }
  };
  protoOf(Game).tr = function () {
    var tmp0_elvis_lhs = this.rj_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var s = tmp;
    if (s.ed() || s.dc_1 || this.vj_1 >= 3)
      return Unit_instance;
    s.ur(3);
    this.vj_1 = this.vj_1 + 1 | 0;
    this.oj_1 = Phase_PLAY_getInstance();
    this.fk_1 = 0.0;
    this.ij_1.zp(Cue_UNLOCK_getInstance(), -1, 0.0);
    this.op();
    this.pp();
  };
  protoOf(Game).vr = function () {
    var tmp;
    var tmp_0;
    if (this.jj_1.fq() < 150 || !this.oj_1.equals(Phase_STUCK_getInstance())) {
      tmp_0 = true;
    } else {
      var tmp0_safe_receiver = this.rj_1;
      tmp_0 = !((tmp0_safe_receiver == null ? null : tmp0_safe_receiver.dc_1) === false);
    }
    if (tmp_0) {
      tmp = true;
    } else {
      tmp = this.vj_1 >= 3;
    }
    if (tmp)
      return false;
    var _receiver__tnumb7 = this.jj_1;
    _receiver__tnumb7.gq(_receiver__tnumb7.fq() - 150 | 0);
    this.tr();
    return true;
  };
  protoOf(Game).wr = function (t) {
    if (!equals(this.xj_1, t) && !this.oj_1.equals(Phase_STUCK_getInstance()) || this.jj_1.fq() < t.zr_1)
      return false;
    var _receiver__tnumb7 = this.jj_1;
    _receiver__tnumb7.gq(_receiver__tnumb7.fq() - t.zr_1 | 0);
    this.bs(t);
    return true;
  };
  protoOf(Game).bs = function (t) {
    this.jj_1.jp(t, 1);
    this.xj_1 = null;
    this.pp();
    this.rr(t);
  };
  protoOf(Game).cs = function () {
    if (!this.ak_1 && this.oj_1.equals(Phase_WON_getInstance())) {
      this.ak_1 = true;
      var _receiver__tnumb7 = this.jj_1;
      _receiver__tnumb7.gq(_receiver__tnumb7.fq() + this.zj_1 | 0);
      this.pp();
    }
  };
  protoOf(Game).ds = function (n) {
    var _receiver__tnumb7 = this.jj_1;
    _receiver__tnumb7.gq(_receiver__tnumb7.fq() + n | 0);
    this.pp();
  };
  protoOf(Game).es = function (m, n, price) {
    if (this.jj_1.fs(m, n))
      return true;
    if (n > this.bl(m) || this.jj_1.fq() < price)
      return false;
    var _receiver__tnumb7 = this.jj_1;
    _receiver__tnumb7.gq(_receiver__tnumb7.fq() - price | 0);
    this.jj_1.gs(m, n);
    this.ij_1.zp(Cue_UNLOCK_getInstance(), -1, 0.0);
    this.pp();
    return true;
  };
  protoOf(Game).hs = function (m, n) {
    var tmp0_elvis_lhs = this.jj_1.is(m, n, this.bl(m));
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return false;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var p = tmp;
    if (this.jj_1.fq() < p.ls_1)
      return false;
    var _receiver__tnumb7 = this.jj_1;
    _receiver__tnumb7.gq(_receiver__tnumb7.fq() - p.ls_1 | 0);
    this.jj_1.ms(m, p.js_1, p.ks_1);
    this.ij_1.zp(Cue_UNLOCK_getInstance(), -1, 0.0);
    this.pp();
    return true;
  };
  protoOf(Game).pp = function () {
    var s = this.rj_1;
    var tmp = this;
    var tmp1_elvis_lhs = s == null ? null : s.gc_1;
    tmp.xk_1 = tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
    var stuck = this.oj_1.equals(Phase_STUCK_getInstance());
    var tmp_0 = this.oj_1;
    var tmp_1 = this.pj_1;
    var tmp_2 = this.qj_1;
    var tmp_3 = this.eq(this.pj_1, this.qj_1);
    var tmp_4 = this.jj_1.fq();
    // Inline function 'kotlin.collections.map' call
    var this_0 = get_tools(this.pj_1);
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.f();
    while (_iterator__ex2g4s.g()) {
      var item = _iterator__ex2g4s.h();
      var tmp$ret$2 = to(item, this.jj_1.sr(item));
      destination.e(tmp$ret$2);
    }
    var tmp_5 = destination;
    var tmp_6 = s == null ? 0 : s.fc_1 - s.gc_1 | 0;
    var tmp3_elvis_lhs = s == null ? null : s.fc_1;
    var tmp_7 = tmp3_elvis_lhs == null ? 1 : tmp3_elvis_lhs;
    var tmp5_elvis_lhs = s == null ? null : s.tb_1;
    var tmp_8 = tmp5_elvis_lhs == null ? 0 : tmp5_elvis_lhs;
    var tmp_9 = active(this);
    var tmp_10;
    if (s == null) {
      tmp_10 = null;
    } else {
      // Inline function 'kotlin.let' call
      var tmp0 = s.bc_1;
      // Inline function 'kotlin.math.max' call
      var b = s.cc_1;
      tmp_10 = Math.max(tmp0, b);
    }
    var tmp7_elvis_lhs = tmp_10;
    var tmp_11 = tmp7_elvis_lhs == null ? 0 : tmp7_elvis_lhs;
    var tmp_12 = this.xj_1;
    // Inline function 'kotlin.collections.isNotEmpty' call
    var tmp_13 = !this.sj_1.p();
    var tmp_14 = !(s == null) && s.mb_1.equals(Rule_COLOR_getInstance()) && !(s.zb_1 === s.ac_1) && s.tb_1 > 1 && s.yb_1.equals(Shot_PLAIN_getInstance());
    var tmp_15 = this.yj_1;
    var tmp_16 = this.zj_1;
    var tmp_17;
    if (this.oj_1.equals(Phase_WON_getInstance()) && this.vj_1 === 0) {
      var tmp9_elvis_lhs = s == null ? null : s.tb_1;
      tmp_17 = tmp9_elvis_lhs == null ? 0 : tmp9_elvis_lhs;
    } else {
      tmp_17 = 0;
    }
    var tmp_18 = tmp_17;
    var tmp_19 = this.ak_1;
    var tmp_20 = this.bk_1;
    var tmp_21 = this.ck_1;
    var tmp_22 = this.dk_1;
    var tmp_23;
    var tmp_24;
    if (this.qj_1 === 1 && this.oj_1.equals(Phase_PLAY_getInstance())) {
      var tmp11_elvis_lhs = s == null ? null : s.ub_1;
      tmp_24 = (tmp11_elvis_lhs == null ? 0 : tmp11_elvis_lhs) < 2;
    } else {
      tmp_24 = false;
    }
    if (tmp_24) {
      tmp_23 = 1;
    } else {
      if (this.qj_1 === 2 && this.pj_1.equals(Mode_COLOR_getInstance()) && this.oj_1.equals(Phase_PLAY_getInstance())) {
        tmp_23 = 2;
      } else {
        tmp_23 = 0;
      }
    }
    var tmp_25 = tmp_23;
    var tmp_26 = (s == null ? null : s.dc_1) === true;
    var tmp_27;
    var tmp_28;
    if (stuck) {
      tmp_28 = (s == null ? null : s.dc_1) === false;
    } else {
      tmp_28 = false;
    }
    if (tmp_28) {
      tmp_27 = this.vj_1 < 3;
    } else {
      tmp_27 = false;
    }
    this.ij_1.ns(new Hud(tmp_0, tmp_1, tmp_2, tmp_3, tmp_4, tmp_5, tmp_6, tmp_7, tmp_8, tmp_9, tmp_11, tmp_12, tmp_13, tmp_14, tmp_15, tmp_16, tmp_18, tmp_19, tmp_20, tmp_21, tmp_22, tmp_25, tmp_26, tmp_27, 150, this.uj_1));
  };
  function Hud(phase, mode, number, hard, coins, tools, done, total, balls, active, activeLeft, offer, canUndo, canSwap, stars, reward, spare, doubled, note, noteValue, noteId, coach, fallen, canMore, morePrice, rescued) {
    phase = phase === VOID ? Phase_HOME_getInstance() : phase;
    mode = mode === VOID ? Mode_TOWER_getInstance() : mode;
    number = number === VOID ? 1 : number;
    hard = hard === VOID ? 0 : hard;
    coins = coins === VOID ? 0 : coins;
    tools = tools === VOID ? emptyList() : tools;
    done = done === VOID ? 0 : done;
    total = total === VOID ? 1 : total;
    balls = balls === VOID ? 0 : balls;
    active = active === VOID ? null : active;
    activeLeft = activeLeft === VOID ? 0 : activeLeft;
    offer = offer === VOID ? null : offer;
    canUndo = canUndo === VOID ? false : canUndo;
    canSwap = canSwap === VOID ? false : canSwap;
    stars = stars === VOID ? 0 : stars;
    reward = reward === VOID ? 0 : reward;
    spare = spare === VOID ? 0 : spare;
    doubled = doubled === VOID ? false : doubled;
    note = note === VOID ? Note_NONE_getInstance() : note;
    noteValue = noteValue === VOID ? 0 : noteValue;
    noteId = noteId === VOID ? 0 : noteId;
    coach = coach === VOID ? 0 : coach;
    fallen = fallen === VOID ? false : fallen;
    canMore = canMore === VOID ? false : canMore;
    morePrice = morePrice === VOID ? 150 : morePrice;
    rescued = rescued === VOID ? 0 : rescued;
    this.os_1 = phase;
    this.ps_1 = mode;
    this.qs_1 = number;
    this.rs_1 = hard;
    this.ss_1 = coins;
    this.ts_1 = tools;
    this.us_1 = done;
    this.vs_1 = total;
    this.ws_1 = balls;
    this.xs_1 = active;
    this.ys_1 = activeLeft;
    this.zs_1 = offer;
    this.at_1 = canUndo;
    this.bt_1 = canSwap;
    this.ct_1 = stars;
    this.dt_1 = reward;
    this.et_1 = spare;
    this.ft_1 = doubled;
    this.gt_1 = note;
    this.ht_1 = noteValue;
    this.it_1 = noteId;
    this.jt_1 = coach;
    this.kt_1 = fallen;
    this.lt_1 = canMore;
    this.mt_1 = morePrice;
    this.nt_1 = rescued;
  }
  protoOf(Hud).toString = function () {
    return 'Hud(phase=' + this.os_1.toString() + ', mode=' + this.ps_1.toString() + ', number=' + this.qs_1 + ', hard=' + this.rs_1 + ', coins=' + this.ss_1 + ', tools=' + toString_1(this.ts_1) + ', done=' + this.us_1 + ', total=' + this.vs_1 + ', balls=' + this.ws_1 + ', active=' + toString_0(this.xs_1) + ', activeLeft=' + this.ys_1 + ', offer=' + toString_0(this.zs_1) + ', canUndo=' + this.at_1 + ', canSwap=' + this.bt_1 + ', stars=' + this.ct_1 + ', reward=' + this.dt_1 + ', spare=' + this.et_1 + ', doubled=' + this.ft_1 + ', note=' + this.gt_1.toString() + ', noteValue=' + this.ht_1 + ', noteId=' + this.it_1 + ', coach=' + this.jt_1 + ', fallen=' + this.kt_1 + ', canMore=' + this.lt_1 + ', morePrice=' + this.mt_1 + ', rescued=' + this.nt_1 + ')';
  };
  protoOf(Hud).hashCode = function () {
    var result = this.os_1.hashCode();
    result = imul(result, 31) + this.ps_1.hashCode() | 0;
    result = imul(result, 31) + this.qs_1 | 0;
    result = imul(result, 31) + this.rs_1 | 0;
    result = imul(result, 31) + this.ss_1 | 0;
    result = imul(result, 31) + hashCode_0(this.ts_1) | 0;
    result = imul(result, 31) + this.us_1 | 0;
    result = imul(result, 31) + this.vs_1 | 0;
    result = imul(result, 31) + this.ws_1 | 0;
    result = imul(result, 31) + (this.xs_1 == null ? 0 : this.xs_1.hashCode()) | 0;
    result = imul(result, 31) + this.ys_1 | 0;
    result = imul(result, 31) + (this.zs_1 == null ? 0 : this.zs_1.hashCode()) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.at_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.bt_1) | 0;
    result = imul(result, 31) + this.ct_1 | 0;
    result = imul(result, 31) + this.dt_1 | 0;
    result = imul(result, 31) + this.et_1 | 0;
    result = imul(result, 31) + getBooleanHashCode(this.ft_1) | 0;
    result = imul(result, 31) + this.gt_1.hashCode() | 0;
    result = imul(result, 31) + this.ht_1 | 0;
    result = imul(result, 31) + this.it_1 | 0;
    result = imul(result, 31) + this.jt_1 | 0;
    result = imul(result, 31) + getBooleanHashCode(this.kt_1) | 0;
    result = imul(result, 31) + getBooleanHashCode(this.lt_1) | 0;
    result = imul(result, 31) + this.mt_1 | 0;
    result = imul(result, 31) + this.nt_1 | 0;
    return result;
  };
  protoOf(Hud).equals = function (other) {
    if (this === other)
      return true;
    if (!(other instanceof Hud))
      return false;
    if (!this.os_1.equals(other.os_1))
      return false;
    if (!this.ps_1.equals(other.ps_1))
      return false;
    if (!(this.qs_1 === other.qs_1))
      return false;
    if (!(this.rs_1 === other.rs_1))
      return false;
    if (!(this.ss_1 === other.ss_1))
      return false;
    if (!equals(this.ts_1, other.ts_1))
      return false;
    if (!(this.us_1 === other.us_1))
      return false;
    if (!(this.vs_1 === other.vs_1))
      return false;
    if (!(this.ws_1 === other.ws_1))
      return false;
    if (!equals(this.xs_1, other.xs_1))
      return false;
    if (!(this.ys_1 === other.ys_1))
      return false;
    if (!equals(this.zs_1, other.zs_1))
      return false;
    if (!(this.at_1 === other.at_1))
      return false;
    if (!(this.bt_1 === other.bt_1))
      return false;
    if (!(this.ct_1 === other.ct_1))
      return false;
    if (!(this.dt_1 === other.dt_1))
      return false;
    if (!(this.et_1 === other.et_1))
      return false;
    if (!(this.ft_1 === other.ft_1))
      return false;
    if (!this.gt_1.equals(other.gt_1))
      return false;
    if (!(this.ht_1 === other.ht_1))
      return false;
    if (!(this.it_1 === other.it_1))
      return false;
    if (!(this.jt_1 === other.jt_1))
      return false;
    if (!(this.kt_1 === other.kt_1))
      return false;
    if (!(this.lt_1 === other.lt_1))
      return false;
    if (!(this.mt_1 === other.mt_1))
      return false;
    if (!(this.nt_1 === other.nt_1))
      return false;
    return true;
  };
  var static_init_called_0;
  function static_init_0() {
    if (static_init_called_0)
      return Unit_instance;
    static_init_called_0 = true;
    Phase_HOME_instance = new Phase('HOME', 0);
    Phase_PLAY_instance = new Phase('PLAY', 1);
    Phase_WON_instance = new Phase('WON', 2);
    Phase_STUCK_instance = new Phase('STUCK', 3);
  }
  var Phase_HOME_instance;
  var Phase_PLAY_instance;
  var Phase_WON_instance;
  var Phase_STUCK_instance;
  function Phase(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  var static_init_called_1;
  function static_init_1() {
    if (static_init_called_1)
      return Unit_instance;
    static_init_called_1 = true;
    Note_NONE_instance = new Note('NONE', 0);
    Note_GOOD_instance = new Note('GOOD', 1);
    Note_GREAT_instance = new Note('GREAT', 2);
    Note_WOW_instance = new Note('WOW', 3);
    Note_LAST_instance = new Note('LAST', 4);
  }
  var Note_NONE_instance;
  var Note_GOOD_instance;
  var Note_GREAT_instance;
  var Note_WOW_instance;
  var Note_LAST_instance;
  function values() {
    static_init_1();
    return [Note_NONE_getInstance(), Note_GOOD_getInstance(), Note_GREAT_getInstance(), Note_WOW_getInstance(), Note_LAST_getInstance()];
  }
  function get_entries() {
    static_init_1();
    if ($ENTRIES == null)
      $ENTRIES = enumEntries(values());
    return $ENTRIES;
  }
  var $ENTRIES;
  function Note(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function Phase_HOME_getInstance() {
    static_init_0();
    return Phase_HOME_instance;
  }
  function Phase_PLAY_getInstance() {
    static_init_0();
    return Phase_PLAY_instance;
  }
  function Phase_WON_getInstance() {
    static_init_0();
    return Phase_WON_instance;
  }
  function Phase_STUCK_getInstance() {
    static_init_0();
    return Phase_STUCK_instance;
  }
  function Note_NONE_getInstance() {
    static_init_1();
    return Note_NONE_instance;
  }
  function Note_GOOD_getInstance() {
    static_init_1();
    return Note_GOOD_instance;
  }
  function Note_GREAT_getInstance() {
    static_init_1();
    return Note_GREAT_instance;
  }
  function Note_WOW_getInstance() {
    static_init_1();
    return Note_WOW_instance;
  }
  function Note_LAST_getInstance() {
    static_init_1();
    return Note_LAST_instance;
  }
  function get_GIFTS() {
    _init_properties_Save_kt__3e3icd();
    return GIFTS;
  }
  var GIFTS;
  function Gift(coins, tool, count) {
    tool = tool === VOID ? null : tool;
    count = count === VOID ? 0 : count;
    this.ot_1 = coins;
    this.pt_1 = tool;
    this.qt_1 = count;
  }
  var static_init_called_2;
  function static_init_2() {
    if (static_init_called_2)
      return Unit_instance;
    static_init_called_2 = true;
    Tool_BOMB_instance = new Tool('BOMB', 0, 80, 2);
    Tool_GIANT_instance = new Tool('GIANT', 1, 100, 1);
    Tool_TRIPLE_instance = new Tool('TRIPLE', 2, 60, 2);
    Tool_RAINBOW_instance = new Tool('RAINBOW', 3, 80, 2);
    Tool_SHIELD_instance = new Tool('SHIELD', 4, 80, 2);
    Tool_BRAKE_instance = new Tool('BRAKE', 5, 60, 2);
    Tool_UNDO_instance = new Tool('UNDO', 6, 40, 3);
  }
  var Tool_BOMB_instance;
  var Tool_GIANT_instance;
  var Tool_TRIPLE_instance;
  var Tool_RAINBOW_instance;
  var Tool_SHIELD_instance;
  var Tool_BRAKE_instance;
  var Tool_UNDO_instance;
  function valueOf(value) {
    static_init_2();
    switch (value) {
      case 'BOMB':
        return Tool_BOMB_getInstance();
      case 'GIANT':
        return Tool_GIANT_getInstance();
      case 'TRIPLE':
        return Tool_TRIPLE_getInstance();
      case 'RAINBOW':
        return Tool_RAINBOW_getInstance();
      case 'SHIELD':
        return Tool_SHIELD_getInstance();
      case 'BRAKE':
        return Tool_BRAKE_getInstance();
      case 'UNDO':
        return Tool_UNDO_getInstance();
      default:
        THROW_IAE('No enum constant com.thanhdesign.towersmashcove.core.Tool.' + value);
        break;
    }
  }
  function Tool(name, ordinal, price, gift) {
    Enum.call(this, name, ordinal);
    this.zr_1 = price;
    this.as_1 = gift;
  }
  function int($this, k, d) {
    var tmp0_safe_receiver = $this.jl_1.rt(k);
    var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : toIntOrNull(tmp0_safe_receiver);
    return tmp1_elvis_lhs == null ? d : tmp1_elvis_lhs;
  }
  function put($this, k, x) {
    return $this.jl_1.st(k, x.toString());
  }
  function stay($this, m, n) {
    var x = n > $this.tt(m) ? n : 0;
    if (!(int($this, 'at_' + m.q1_1, 0) === x)) {
      put($this, 'at_' + m.q1_1, x);
    }
  }
  function hand($this, g, times) {
    times = times === VOID ? 1 : times;
    $this.gq($this.fq() + imul(g.ot_1, times) | 0);
    var tmp0_safe_receiver = g.pt_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      $this.jp(tmp0_safe_receiver, imul(g.qt_1, times));
    }
  }
  function missed($this, today) {
    // Inline function 'kotlin.let' call
    var it = int($this, 'str_day', -99);
    return it > (today + 1 | 0) ? 0 : coerceAtLeast((today - it | 0) - 1 | 0, 0);
  }
  function Save(v) {
    this.jl_1 = v;
  }
  protoOf(Save).gq = function (x) {
    return put(this, 'coins', coerceIn_0(x, 0, 9999999));
  };
  protoOf(Save).fq = function () {
    return int(this, 'coins', 150);
  };
  protoOf(Save).sr = function (t) {
    return int(this, 'tool_' + t.q1_1, t.as_1);
  };
  protoOf(Save).jp = function (t, n) {
    return put(this, 'tool_' + t.q1_1, coerceIn_0(this.sr(t) + n | 0, 0, 999));
  };
  protoOf(Save).tt = function (m) {
    return int(this, 'open_' + m.q1_1, 1);
  };
  protoOf(Save).fs = function (m, n) {
    var tmp;
    if (n <= this.tt(m)) {
      tmp = true;
    } else {
      var tmp0_safe_receiver = this.jl_1.rt('more_' + m.q1_1);
      var tmp_0 = tmp0_safe_receiver == null ? null : getOrNull_1(tmp0_safe_receiver, n - 1 | 0);
      tmp = equals(tmp_0 == null ? null : new Char(tmp_0), new Char(_Char___init__impl__6a9atx(49)));
    }
    return tmp;
  };
  protoOf(Save).ut = function (m) {
    var tmp0_elvis_lhs = this.jl_1.rt('more_' + m.q1_1);
    return tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs;
  };
  protoOf(Save).ms = function (m, from, to) {
    if (to < from || to <= this.tt(m))
      return Unit_instance;
    var s = new StringBuilder(this.ut(m));
    while (s.a() < to) {
      s.i6(_Char___init__impl__6a9atx(48));
    }
    var t = s.toString();
    this.jl_1.st('more_' + m.q1_1, substring(t, 0, from - 1 | 0) + repeat('1', (to - from | 0) + 1 | 0) + substring_0(t, to));
  };
  protoOf(Save).gs = function (m, from, to, $super) {
    to = to === VOID ? from : to;
    var tmp;
    if ($super === VOID) {
      this.ms(m, from, to);
      tmp = Unit_instance;
    } else {
      tmp = $super.ms.call(this, m, from, to);
    }
    return tmp;
  };
  protoOf(Save).is = function (m, n, total) {
    // Inline function 'kotlin.comparisons.minOf' call
    var b = (total - 10 | 0) + 1 | 0;
    var tmp$ret$0 = Math.min(n, b);
    var a = coerceAtLeast(tmp$ret$0, 1);
    // Inline function 'kotlin.comparisons.minOf' call
    var a_0 = (a + 10 | 0) - 1 | 0;
    var b_0 = Math.min(a_0, total);
    var tmp0 = numberRangeToNumber(a, b_0);
    var tmp$ret$2;
    $l$block: {
      // Inline function 'kotlin.collections.count' call
      var tmp;
      if (isInterface(tmp0, Collection)) {
        tmp = tmp0.p();
      } else {
        tmp = false;
      }
      if (tmp) {
        tmp$ret$2 = 0;
        break $l$block;
      }
      var count = 0;
      var inductionVariable = tmp0.x9_1;
      var last = tmp0.y9_1;
      if (inductionVariable <= last)
        do {
          var element = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var it = element;
          if (!this.fs(m, it)) {
            count = count + 1 | 0;
            checkCountOverflow(count);
          }
        }
         while (!(element === last));
      tmp$ret$2 = count;
    }
    var shut = tmp$ret$2;
    return shut < 3 ? null : new Deal(a, b_0, imul(shut, 50));
  };
  protoOf(Save).uq = function (m) {
    var n = int(this, 'at_' + m.q1_1, 0);
    return n > this.tt(m) && this.fs(m, n) ? n : this.tt(m);
  };
  protoOf(Save).cr = function (m, n) {
    if (this.fs(m, n) && this.vt(m, n) === 0) {
      stay(this, m, n);
    }
  };
  protoOf(Save).wt = function (m, n) {
    return this.fs(m, n + 1 | 0) ? n + 1 | 0 : this.uq(m);
  };
  protoOf(Save).vt = function (m, n) {
    var tmp0_safe_receiver = this.jl_1.rt('stars_' + m.q1_1);
    var tmp1_safe_receiver = tmp0_safe_receiver == null ? null : getOrNull_1(tmp0_safe_receiver, n - 1 | 0);
    var tmp;
    var tmp_0 = tmp1_safe_receiver;
    if ((tmp_0 == null ? null : new Char(tmp_0)) == null) {
      tmp = null;
    } else {
      tmp = digitToIntOrNull(tmp1_safe_receiver);
    }
    var tmp2_elvis_lhs = tmp;
    return tmp2_elvis_lhs == null ? 0 : tmp2_elvis_lhs;
  };
  protoOf(Save).xt = function (m) {
    var tmp0_safe_receiver = this.jl_1.rt('stars_' + m.q1_1);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.text.sumOf' call
      var sum = 0;
      var inductionVariable = 0;
      while (inductionVariable < charSequenceLength(tmp0_safe_receiver)) {
        var element = charSequenceGet(tmp0_safe_receiver, inductionVariable);
        inductionVariable = inductionVariable + 1 | 0;
        var tmp_0 = sum;
        var tmp0_elvis_lhs = digitToIntOrNull(element);
        sum = tmp_0 + (tmp0_elvis_lhs == null ? 0 : tmp0_elvis_lhs) | 0;
      }
      tmp = sum;
    }
    var tmp1_elvis_lhs = tmp;
    return tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs;
  };
  protoOf(Save).hq = function (m, n, stars, total) {
    if (!this.fs(m, n)) {
      var _unary__edvuaz = this.yt();
      this.zt(_unary__edvuaz + 1 | 0);
      return Unit_instance;
    }
    var first = this.vt(m, n) === 0;
    var tmp0_elvis_lhs = this.jl_1.rt('stars_' + m.q1_1);
    var s = new StringBuilder(tmp0_elvis_lhs == null ? '' : tmp0_elvis_lhs);
    while (s.a() < n) {
      s.i6(_Char___init__impl__6a9atx(48));
    }
    var tmp1_elvis_lhs = digitToIntOrNull(s.b(n - 1 | 0));
    if (stars > (tmp1_elvis_lhs == null ? 0 : tmp1_elvis_lhs)) {
      var t = s.toString();
      this.jl_1.st('stars_' + m.q1_1, substring(t, 0, n - 1 | 0) + stars + substring_0(t, n));
    } else {
      this.jl_1.st('stars_' + m.q1_1, s.toString());
    }
    var k = n + 1 | 0;
    while (this.vt(m, k) > 0) {
      k = k + 1 | 0;
    }
    if (n === this.tt(m)) {
      put(this, 'open_' + m.q1_1, k);
    } else if (n > this.tt(m) && n < total) {
      this.gs(m, n + 1 | 0);
    }
    if (first) {
      stay(this, m, this.fs(m, k) ? k : 0);
    }
    var _unary__edvuaz_0 = this.yt();
    this.zt(_unary__edvuaz_0 + 1 | 0);
  };
  protoOf(Save).zt = function (x) {
    return put(this, 'wins', x);
  };
  protoOf(Save).yt = function () {
    return int(this, 'wins', 0);
  };
  protoOf(Save).kl = function (m, n) {
    return this.au() >= 0 ? this.au() : (((n - 1 | 0) / 10 | 0) + m.r1_1 | 0) % 5 | 0;
  };
  protoOf(Save).tq = function (m) {
    return this.jl_1.st('last', m.q1_1);
  };
  protoOf(Save).zq = function () {
    var tmp0 = get_entries_0();
    var tmp$ret$0;
    $l$block: {
      // Inline function 'kotlin.collections.firstOrNull' call
      var _iterator__ex2g4s = tmp0.f();
      while (_iterator__ex2g4s.g()) {
        var element = _iterator__ex2g4s.h();
        if (element.q1_1 === this.jl_1.rt('last')) {
          tmp$ret$0 = element;
          break $l$block;
        }
      }
      tmp$ret$0 = null;
    }
    var tmp0_elvis_lhs = tmp$ret$0;
    return tmp0_elvis_lhs == null ? Mode_TOWER_getInstance() : tmp0_elvis_lhs;
  };
  protoOf(Save).iq = function (s) {
    return this.jl_1.st('run', s);
  };
  protoOf(Save).wq = function () {
    return this.jl_1.rt('run');
  };
  protoOf(Save).oq = function (x) {
    return put(this, 'scenery', x);
  };
  protoOf(Save).au = function () {
    return coerceIn_0(int(this, 'scenery', -1), -1, 4);
  };
  protoOf(Save).mq = function () {
    return this.au() < 0 && this.lq('feast', true);
  };
  protoOf(Save).lq = function (k, d) {
    var tmp0_safe_receiver = this.jl_1.rt('is_' + k);
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = tmp0_safe_receiver === '1';
    }
    var tmp1_elvis_lhs = tmp;
    return tmp1_elvis_lhs == null ? d : tmp1_elvis_lhs;
  };
  protoOf(Save).bu = function (k, d, x) {
    return this.jl_1.st('is_' + k, x ? '1' : '0');
  };
  protoOf(Save).cu = function () {
    return (int(this, 'gift_n', 0) % 7 | 0) + 1 | 0;
  };
  protoOf(Save).du = function () {
    return int(this, 'gift_n', 0);
  };
  protoOf(Save).eu = function (today) {
    // Inline function 'kotlin.let' call
    var it = int(this, 'gift_day', -9);
    return it < today || it > (today + 1 | 0);
  };
  protoOf(Save).fu = function (today, times) {
    var n = this.cu();
    put(this, 'gift_day', today);
    put(this, 'gift_n', n);
    // Inline function 'kotlin.also' call
    var this_0 = get_GIFTS().n(n - 1 | 0);
    hand(this, this_0, times);
    return this_0;
  };
  protoOf(Save).gu = function () {
    return int(this, 'str_tickets', 1);
  };
  protoOf(Save).hu = function () {
    return int(this, 'str_best', 0);
  };
  protoOf(Save).iu = function (today) {
    var tmp;
    if (int(this, 'str_n', 0) > 0) {
      // Inline function 'kotlin.let' call
      var it = int(this, 'str_day', -99);
      tmp = it === today || it === (today + 1 | 0);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(Save).ju = function (today) {
    var n = int(this, 'str_n', 0);
    return n > 0 && missed(this, today) <= this.gu() ? n : 0;
  };
  protoOf(Save).ku = function (today) {
    if (int(this, 'str_lost_day', -99) === today)
      return int(this, 'str_lost', 0);
    var n = int(this, 'str_n', 0);
    return n >= 2 && this.ju(today) === 0 && missed(this, today) <= (this.gu() + 2 | 0) ? n : 0;
  };
  protoOf(Save).lu = function (today) {
    if (this.iu(today))
      return null;
    var before = this.ju(today);
    var used = before > 0 ? missed(this, today) : 0;
    var lost = before === 0 ? this.ku(today) : 0;
    if (lost > 0) {
      put(this, 'str_lost', lost);
      put(this, 'str_lost_day', today);
    }
    var n = before + 1 | 0;
    var t = this.gu() - used | 0;
    var won = (n % 7 | 0) === 0 && t < 2;
    if (won) {
      t = t + 1 | 0;
    }
    put(this, 'str_n', n);
    put(this, 'str_day', today);
    put(this, 'str_tickets', t);
    if (n > this.hu()) {
      put(this, 'str_best', n);
    }
    var prize = milestone(n);
    if (!(prize == null)) {
      hand(this, prize);
    }
    return new StreakDay(n, used, won, prize);
  };
  protoOf(Save).mu = function (today) {
    var n = this.ku(today);
    if (n === 0)
      return null;
    var done = this.iu(today);
    put(this, 'str_n', n);
    put(this, 'str_day', today - 1 | 0);
    put(this, 'str_lost', 0);
    put(this, 'str_lost_day', -99);
    return done ? this.lu(today) : null;
  };
  var static_init_called_3;
  function static_init_3() {
    if (static_init_called_3)
      return Unit_instance;
    static_init_called_3 = true;
    Mode_TOWER_instance = new Mode('TOWER', 0, 'tower');
    Mode_COLOR_instance = new Mode('COLOR', 1, 'color');
    Mode_GUARD_instance = new Mode('GUARD', 2, 'guard');
    Mode_SPIN_instance = new Mode('SPIN', 3, 'spin');
  }
  var Mode_TOWER_instance;
  var Mode_COLOR_instance;
  var Mode_GUARD_instance;
  var Mode_SPIN_instance;
  function values_0() {
    static_init_3();
    return [Mode_TOWER_getInstance(), Mode_COLOR_getInstance(), Mode_GUARD_getInstance(), Mode_SPIN_getInstance()];
  }
  function valueOf_0(value) {
    static_init_3();
    switch (value) {
      case 'TOWER':
        return Mode_TOWER_getInstance();
      case 'COLOR':
        return Mode_COLOR_getInstance();
      case 'GUARD':
        return Mode_GUARD_getInstance();
      case 'SPIN':
        return Mode_SPIN_getInstance();
      default:
        THROW_IAE('No enum constant com.thanhdesign.towersmashcove.core.Mode.' + value);
        break;
    }
  }
  function get_entries_0() {
    static_init_3();
    if ($ENTRIES_0 == null)
      $ENTRIES_0 = enumEntries(values_0());
    return $ENTRIES_0;
  }
  var $ENTRIES_0;
  function Mode(name, ordinal, file) {
    Enum.call(this, name, ordinal);
    this.al_1 = file;
  }
  protoOf(Mode).hl = function () {
    return get_entries_3().n(this.r1_1);
  };
  function StreakDay(days, used, ticket, prize) {
    this.nu_1 = days;
    this.ou_1 = used;
    this.pu_1 = ticket;
    this.qu_1 = prize;
  }
  function Deal(from, to, price) {
    this.js_1 = from;
    this.ks_1 = to;
    this.ls_1 = price;
  }
  function nextMilestone(n) {
    _init_properties_Save_kt__3e3icd();
    var k = n + 1 | 0;
    while (milestone(k) == null) {
      k = k + 1 | 0;
    }
    return k;
  }
  function milestone(n) {
    _init_properties_Save_kt__3e3icd();
    return n === 3 ? new Gift(50, Tool_TRIPLE_getInstance(), 2) : n === 7 ? new Gift(100, Tool_GIANT_getInstance(), 1) : n === 14 ? new Gift(150, Tool_BOMB_getInstance(), 2) : n === 30 ? new Gift(300, Tool_GIANT_getInstance(), 3) : n > 30 && (n % 30 | 0) === 0 ? new Gift(300, Tool_GIANT_getInstance(), 2) : null;
  }
  function get_tools(_this__u8e3s4) {
    _init_properties_Save_kt__3e3icd();
    var tmp;
    switch (_this__u8e3s4.r1_1) {
      case 0:
        tmp = listOf_0([Tool_BOMB_getInstance(), Tool_GIANT_getInstance(), Tool_TRIPLE_getInstance(), Tool_UNDO_getInstance()]);
        break;
      case 1:
        tmp = listOf_0([Tool_RAINBOW_getInstance(), Tool_BOMB_getInstance(), Tool_UNDO_getInstance()]);
        break;
      case 2:
        tmp = listOf_0([Tool_SHIELD_getInstance(), Tool_TRIPLE_getInstance(), Tool_UNDO_getInstance()]);
        break;
      case 3:
        tmp = listOf_0([Tool_BRAKE_getInstance(), Tool_BOMB_getInstance(), Tool_GIANT_getInstance(), Tool_UNDO_getInstance()]);
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
    return tmp;
  }
  function get_shot(_this__u8e3s4) {
    _init_properties_Save_kt__3e3icd();
    switch (_this__u8e3s4.r1_1) {
      case 0:
        return Shot_BOMB_getInstance();
      case 1:
        return Shot_GIANT_getInstance();
      case 2:
        return Shot_TRIPLE_getInstance();
      case 3:
        return Shot_RAINBOW_getInstance();
      default:
        return null;
    }
  }
  function Tool_BOMB_getInstance() {
    static_init_2();
    return Tool_BOMB_instance;
  }
  function Tool_GIANT_getInstance() {
    static_init_2();
    return Tool_GIANT_instance;
  }
  function Tool_TRIPLE_getInstance() {
    static_init_2();
    return Tool_TRIPLE_instance;
  }
  function Tool_RAINBOW_getInstance() {
    static_init_2();
    return Tool_RAINBOW_instance;
  }
  function Tool_SHIELD_getInstance() {
    static_init_2();
    return Tool_SHIELD_instance;
  }
  function Tool_BRAKE_getInstance() {
    static_init_2();
    return Tool_BRAKE_instance;
  }
  function Tool_UNDO_getInstance() {
    static_init_2();
    return Tool_UNDO_instance;
  }
  function Mode_TOWER_getInstance() {
    static_init_3();
    return Mode_TOWER_instance;
  }
  function Mode_COLOR_getInstance() {
    static_init_3();
    return Mode_COLOR_instance;
  }
  function Mode_GUARD_getInstance() {
    static_init_3();
    return Mode_GUARD_instance;
  }
  function Mode_SPIN_getInstance() {
    static_init_3();
    return Mode_SPIN_instance;
  }
  var properties_initialized_Save_kt_xyscdd;
  function _init_properties_Save_kt__3e3icd() {
    if (!properties_initialized_Save_kt_xyscdd) {
      properties_initialized_Save_kt_xyscdd = true;
      GIFTS = listOf_0([new Gift(30), new Gift(20, Tool_TRIPLE_getInstance(), 1), new Gift(50), new Gift(30, Tool_BOMB_getInstance(), 1), new Gift(70), new Gift(40, Tool_UNDO_getInstance(), 2), new Gift(120, Tool_GIANT_getInstance(), 1)]);
    }
  }
  function get_PROPS() {
    _init_properties_Bay_kt__n9wyg8();
    return PROPS;
  }
  var PROPS;
  function get_FEAST() {
    _init_properties_Bay_kt__n9wyg8();
    return FEAST;
  }
  var FEAST;
  function get_ALL() {
    _init_properties_Bay_kt__n9wyg8();
    return ALL;
  }
  var ALL;
  function f($this, a, b) {
    return a + (b - a) * $this.xu_1.av();
  }
  function put_0($this, n, x, y, z, s, c, yaw, high, bob) {
    c = c === VOID ? $this.yu_1.jv_1 : c;
    yaw = yaw === VOID ? f($this, 0.0, 6.28) : yaw;
    high = high === VOID ? 1.0 : high;
    bob = bob === VOID ? 0.0 : bob;
    if (!$this.ru_1.ai_1.h1(n)) {
      var tmp0 = $this.su_1;
      // Inline function 'kotlin.collections.plusAssign' call
      var element = new Prop(get_ALL().j1(n), x, y, z, yaw, s, c, high, bob);
      tmp0.e(element);
    }
  }
  function island($this, x, z, s, near) {
    var deep = s * f($this, 0.6, 0.8);
    var h = 0.2 * s;
    put_0($this, 'dome', x, -5.0 - 0.12, z, s, $this.yu_1.gv_1, 0.0, 0.13);
    if (near) {
      var tmp0 = $this.tu_1;
      // Inline function 'kotlin.collections.plusAssign' call
      var element = new Ring(x, z, s * 0.97, f($this, 0.0, 1.0));
      tmp0.e(element);
    }
    var cap = !($this.wu_1 === 3);
    put_0($this, 'dome', x + f($this, -0.1, 0.1) * s, -5.0 - 0.1, z - 0.1 * s, s * 0.74, $this.ru_1.wh_1 >= 0 ? $this.ru_1.wh_1 : cap ? Companion_getInstance_15().vv($this.yu_1.jv_1, 16184512, 0.16) : 16777215, 1.0, h / s * 1.25);
    var tmp0_elvis_lhs = $this.ru_1.xh_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      switch ($this.wu_1) {
        case 3:
          tmp = listOf_0(['snowpine', 'snowpine', 'fir', 'snowbush']);
          break;
        case 2:
          tmp = listOf_0(['palm', 'tree', 'palm', 'bush']);
          break;
        default:
          tmp = listOf_0(['palm', 'palm', 'bush']);
          break;
      }
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var trees = tmp;
    var inductionVariable = 0;
    var last = near ? 5 : 7;
    if (inductionVariable < last)
      do {
        var k = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a = f($this, 0.0, 6.28);
        // Inline function 'kotlin.math.sqrt' call
        var x_0 = $this.xu_1.av();
        var d = Math.sqrt(x_0) * 0.5 * s;
        // Inline function 'kotlin.math.cos' call
        var px = x + Math.cos(a) * d;
        // Inline function 'kotlin.math.sin' call
        var pz = z + Math.sin(a) * d * 0.8;
        var t = trees.n($this.xu_1.q(trees.i()));
        var tmp_0 = -5.0 - 0.1;
        var tmp_1 = h * 1.25;
        // Inline function 'kotlin.let' call
        var it = d / (s * 0.74);
        var top = tmp_0 + tmp_1 * (1 - it * it) - 0.12;
        put_0($this, t, px, top, pz, f($this, 0.9, 1.35) * (t === 'palm' ? 1.12 : 1.0), t === 'blossom' ? $this.ru_1.yh_1[($this.ru_1.zh_1 ? x < 0 ? 0 : 1 : k) % $this.ru_1.yh_1.length | 0] : (k % 2 | 0) === 0 ? $this.yu_1.jv_1 : Companion_getInstance_15().vv($this.yu_1.jv_1, 15265914, 0.25));
      }
       while (inductionVariable < last);
    if (s < 6.5) {
      var tmp0_0 = $this.vu_1;
      // Inline function 'kotlin.collections.plusAssign' call
      var element_0 = new Ring(x, z, s, 0.0);
      tmp0_0.e(element_0);
    }
    if (near) {
      var e = -5.0 + 0.13 * s * 0.55 - 0.12;
      switch ($this.wu_1) {
        case 3:
          put_0($this, 'snowman', x + s * 0.5, e - 0.1, z + s * 0.52, 1.1, 16777215, 0.3);
          put_0($this, 'tent', x - s * 0.5, e, z + s * 0.45, 0.9, 16777215, 2.6);
          break;
        case 4:
          put_0($this, 'fire', x + s * 0.45, e, z + s * 0.5, 1.1, 16777215);
          put_0($this, 'tent', x - s * 0.35, e, z + s * 0.5, 1.0, 16777215, 2.8);
          put_0($this, 'lamp', x + s * 0.1, e + 0.1, z + s * 0.55, 0.9, 16777215);
          break;
        case 2:
          put_0($this, 'mushroom', x + s * 0.5, e, z + s * 0.5, 1.3, 16777215);
          put_0($this, 'flowers', x - s * 0.3, e, z + s * 0.56, 0.9, 16777215);
          break;
        default:
          put_0($this, 'parasol', x + s * 0.42, e, z + s * 0.5, 1.0, 16777215, 0.4);
          put_0($this, 'castle', x - s * 0.3, e, z + s * 0.58, 1.0, 16777215, 3.3);
          put_0($this, 'ball', x + s * 0.1, e, z + s * 0.62, 0.9, 16777215);
          break;
      }
    }
  }
  function dress($this) {
    var isle = toList($this.vu_1);
    var _iterator__ex2g4s = $this.ru_1.bi_1.f();
    while (_iterator__ex2g4s.g()) {
      var d = _iterator__ex2g4s.h();
      var n = 0;
      var indexedObject = d.xv_1;
      var inductionVariable = 0;
      var last = indexedObject.length;
      $l$loop: while (inductionVariable < last) {
        var i = charCodeAt(indexedObject, inductionVariable);
        inductionVariable = inductionVariable + 1 | 0;
        var tmp0_elvis_lhs = getOrNull_0(isle, Char__minus_impl_a2frrh(i, _Char___init__impl__6a9atx(49)));
        var tmp;
        if (tmp0_elvis_lhs == null) {
          continue $l$loop;
        } else {
          tmp = tmp0_elvis_lhs;
        }
        var b = tmp;
        var indexedObject_0 = d.yv_1;
        var inductionVariable_0 = 0;
        var last_0 = indexedObject_0.length;
        while (inductionVariable_0 < last_0) {
          var q = charCodeAt(indexedObject_0, inductionVariable_0);
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var p = Companion_getInstance_15().tv_1[Char__minus_impl_a2frrh(q, _Char___init__impl__6a9atx(65))];
          var _unary__edvuaz = n;
          n = _unary__edvuaz + 1 | 0;
          var k = _unary__edvuaz;
          dress$stand($this, d.wv_1, b, p[0], p[1], 1.5 * (d.aw_1 + (d.bw_1 - d.aw_1) * (k * 0.618 % 1.0)), d.zv_1[k % d.zv_1.length | 0], d.dw_1 + ((k % 3 | 0) - 1 | 0) * 0.25, d.cw_1);
        }
      }
    }
    var tmp1_safe_receiver = getOrNull_0(isle, 4);
    if (tmp1_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.collections.filter' call
      var tmp0 = $this.ru_1.bi_1;
      // Inline function 'kotlin.collections.filterTo' call
      var destination = ArrayList_init_$Create$();
      var _iterator__ex2g4s_0 = tmp0.f();
      while (_iterator__ex2g4s_0.g()) {
        var element = _iterator__ex2g4s_0.h();
        if (contains(element.yv_1, _Char___init__impl__6a9atx(65)) || element === $this.ru_1.bi_1.n(0)) {
          destination.e(element);
        }
      }
      var best = destination;
      // Inline function 'kotlin.floatArrayOf' call
      var indexedObject_1 = new Float32Array([-0.7, 0.74, -0.42, 0.46]);
      var inductionVariable_1 = 0;
      var last_1 = indexedObject_1.length;
      $l$loop_0: while (inductionVariable_1 < last_1) {
        var k_0 = inductionVariable_1;
        var u = indexedObject_1[inductionVariable_1];
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var tmp0_elvis_lhs_0 = getOrNull_0(best, k_0 / 2 | 0);
        var tmp_0;
        if (tmp0_elvis_lhs_0 == null) {
          continue $l$loop_0;
        } else {
          tmp_0 = tmp0_elvis_lhs_0;
        }
        var d_0 = tmp_0;
        var tmp_1 = k_0 < 2 ? 0.45 : 0.7;
        // Inline function 'kotlin.comparisons.minOf' call
        var a = d_0.bw_1;
        var tmp$ret$6 = Math.min(a, 1.25);
        dress$stand($this, d_0.wv_1, tmp1_safe_receiver, u, tmp_1, tmp$ret$6 * (k_0 < 2 ? 2.4 : 2.0), d_0.zv_1[k_0 % d_0.zv_1.length | 0], d_0.dw_1 + 0.2 * ((k_0 % 3 | 0) - 1 | 0), d_0.cw_1);
      }
    }
    if (!($this.ru_1.xh_1 == null)) {
      var inductionVariable_2 = 0;
      if (inductionVariable_2 <= 1)
        do {
          var i_0 = inductionVariable_2;
          inductionVariable_2 = inductionVariable_2 + 1 | 0;
          var tmp2_safe_receiver = getOrNull_0(isle, i_0);
          if (tmp2_safe_receiver == null)
            null;
          else {
            // Inline function 'kotlin.let' call
            dress$stand($this, ensureNotNull($this.ru_1.xh_1).n(0), tmp2_safe_receiver, 0.6, -0.05, 1.15, ensureNotNull($this.ru_1.xh_1).n(0) === 'blossom' ? $this.ru_1.yh_1[($this.ru_1.zh_1 ? i_0 : 0) % $this.ru_1.yh_1.length | 0] : $this.yu_1.jv_1, i_0 * 2.0 + 0.6);
          }
        }
         while (inductionVariable_2 <= 1);
    }
    var tmp3_safe_receiver = $this.ru_1.di_1;
    if (tmp3_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.intArrayOf' call
      var indexedObject_2 = new Int32Array([-1, 1]);
      var inductionVariable_3 = 0;
      var last_2 = indexedObject_2.length;
      while (inductionVariable_3 < last_2) {
        var x = indexedObject_2[inductionVariable_3];
        inductionVariable_3 = inductionVariable_3 + 1 | 0;
        put_0($this, tmp3_safe_receiver, x * 1.62, 1.09, 8.9, 1.0, $this.ru_1.ei_1, 0.0);
        put_0($this, tmp3_safe_receiver, x * 1.62, 1.09, 11.4, 1.04, $this.ru_1.ei_1, 0.0);
      }
      put_0($this, tmp3_safe_receiver, -1.62, 1.09, 8.9, 1.62 * 2 / 2.5, $this.ru_1.ei_1, -3.141592653589793 / 2);
    }
    var tmp4_safe_receiver = $this.ru_1.ii_1;
    if (tmp4_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.intArrayOf' call
      var indexedObject_3 = new Int32Array([-1, 1]);
      var inductionVariable_4 = 0;
      var last_3 = indexedObject_3.length;
      while (inductionVariable_4 < last_3) {
        var x_0 = indexedObject_3[inductionVariable_4];
        inductionVariable_4 = inductionVariable_4 + 1 | 0;
        put_0($this, tmp4_safe_receiver, x_0 * 1.62, 1.09, 8.9, $this.ru_1.ki_1, $this.ru_1.ji_1, 0.0);
      }
    }
    var tmp5_safe_receiver = $this.ru_1.fi_1;
    if (tmp5_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      var indexedObject_4 = $this.ru_1.hi_1;
      var inductionVariable_5 = 0;
      var last_4 = indexedObject_4.length;
      $l$loop_1: while (inductionVariable_5 < last_4) {
        var i_1 = charCodeAt(indexedObject_4, inductionVariable_5);
        inductionVariable_5 = inductionVariable_5 + 1 | 0;
        var tmp0_elvis_lhs_1 = getOrNull_0(isle, Char__minus_impl_a2frrh(i_1, _Char___init__impl__6a9atx(49)));
        var tmp_2;
        if (tmp0_elvis_lhs_1 == null) {
          continue $l$loop_1;
        } else {
          tmp_2 = tmp0_elvis_lhs_1;
        }
        var b_0 = tmp_2;
        var k_1 = b_0.gw_1 * 0.3;
        var z = b_0.fw_1 + b_0.gw_1 * 0.34;
        var y = dress$high(b_0, 0.93, 0.34);
        var c = b_0.ew_1 + dress$side(b_0) * 0.55 * b_0.gw_1;
        put_0($this, 'pole', c - k_1 * 1.25, y, z, 1.3);
        put_0($this, 'pole', c + k_1 * 1.25, y, z, 1.3);
        put_0($this, tmp5_safe_receiver, c - k_1 * 1.25, y + 2.05, z, k_1, $this.ru_1.gi_1, -3.141592653589793 / 2);
      }
    }
    var indexedObject_5 = $this.ru_1.li_1;
    var inductionVariable_6 = 0;
    var last_5 = indexedObject_5.length;
    while (inductionVariable_6 < last_5) {
      var i_2 = inductionVariable_6;
      var c_0 = indexedObject_5[inductionVariable_6];
      inductionVariable_6 = inductionVariable_6 + 1 | 0;
      var p_0 = Companion_getInstance_15().uv_1[i_2 % Companion_getInstance_15().uv_1.length | 0];
      put_0($this, 'kite', p_0[0], p_0[1], p_0[2], 1.25, c_0, 0.25 * (1 - i_2 | 0), VOID, 2.2);
    }
    var inductionVariable_7 = 0;
    var last_6 = $this.ru_1.mi_1;
    if (inductionVariable_7 < last_6)
      do {
        var i_3 = inductionVariable_7;
        inductionVariable_7 = inductionVariable_7 + 1 | 0;
        put_0($this, 'ghost', i_3 === 0 ? -7.0 : 7.0, 2.6 + i_3, -14.0 - imul(4, i_3), 1.3, 16777215, i_3 * 2.1, VOID, -1.0);
      }
       while (inductionVariable_7 < last_6);
    // Inline function 'kotlin.collections.isNotEmpty' call
    // Inline function 'kotlin.collections.isEmpty' call
    if (!($this.ru_1.ni_1.length === 0)) {
      var _iterator__ex2g4s_1 = take(isle, 3).f();
      while (_iterator__ex2g4s_1.g()) {
        var b_1 = _iterator__ex2g4s_1.h();
        var c_1 = $this.ru_1.ni_1;
        if ($this.ru_1.oi_1) {
          var inductionVariable_8 = 0;
          if (inductionVariable_8 <= 3)
            do {
              var k_2 = inductionVariable_8;
              inductionVariable_8 = inductionVariable_8 + 1 | 0;
              dress$mark($this, b_1, 0.6, 0.42, 0.35 + 0.28 * k_2, c_1[k_2 % c_1.length | 0], 4.0, 0.95, 0.05 * k_2);
            }
             while (inductionVariable_8 <= 3);
          var inductionVariable_9 = 0;
          if (inductionVariable_9 < 8)
            do {
              var k_3 = inductionVariable_9;
              inductionVariable_9 = inductionVariable_9 + 1 | 0;
              var tmp_3 = 1.45 / b_1.gw_1;
              // Inline function 'kotlin.math.cos' call
              var x_1 = k_3 * 0.785;
              var tmp_4 = 0.6 + tmp_3 * Math.cos(x_1);
              var tmp_5 = 1.45 / b_1.gw_1;
              // Inline function 'kotlin.math.sin' call
              var x_2 = k_3 * 0.785;
              var tmp$ret$20 = Math.sin(x_2);
              dress$mark($this, b_1, tmp_4, 0.42 + tmp_5 * tmp$ret$20, 0.2, 16742938, 6.0, 1.0);
            }
             while (inductionVariable_9 < 8);
        } else {
          var inductionVariable_10 = 0;
          if (inductionVariable_10 < 9)
            do {
              var k_4 = inductionVariable_10;
              inductionVariable_10 = inductionVariable_10 + 1 | 0;
              var a_0 = k_4 * 0.618 % 1.0;
              var g = k_4 * 0.755 % 1.0;
              dress$mark($this, b_1, -0.1 + 0.85 * a_0, 0.34 + 0.2 * g, 0.4 + 0.55 * g, c_1[k_4 % c_1.length | 0], 6.0, 0.9);
            }
             while (inductionVariable_10 < 9);
        }
      }
    }
  }
  function Companion_15() {
    Companion_instance_15 = this;
    this.rv_1 = -5.0;
    this.sv_1 = 1.62;
    var tmp = this;
    // Inline function 'kotlin.floatArrayOf' call
    var tmp_0 = new Float32Array([0.74, 0.4]);
    // Inline function 'kotlin.floatArrayOf' call
    var tmp_1 = new Float32Array([0.44, 0.62]);
    // Inline function 'kotlin.floatArrayOf' call
    var tmp_2 = new Float32Array([0.88, 0.14]);
    // Inline function 'kotlin.floatArrayOf' call
    var tmp_3 = new Float32Array([0.14, 0.66]);
    // Inline function 'kotlin.floatArrayOf' call
    var tmp_4 = new Float32Array([-0.3, 0.6]);
    // Inline function 'kotlin.floatArrayOf' call
    var tmp_5 = new Float32Array([0.6, 0.56]);
    // Inline function 'kotlin.floatArrayOf' call
    var tmp_6 = new Float32Array([0.82, 0.28]);
    // Inline function 'kotlin.floatArrayOf' call
    var tmp_7 = new Float32Array([0.3, 0.66]);
    // Inline function 'kotlin.floatArrayOf' call
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp.tv_1 = [tmp_0, tmp_1, tmp_2, tmp_3, tmp_4, tmp_5, tmp_6, tmp_7, new Float32Array([-0.06, 0.68])];
    var tmp_8 = this;
    // Inline function 'kotlin.floatArrayOf' call
    var tmp_9 = new Float32Array([-3.1, 1.3, -15.0]);
    // Inline function 'kotlin.floatArrayOf' call
    var tmp_10 = new Float32Array([3.9, 1.7, -19.0]);
    // Inline function 'kotlin.floatArrayOf' call
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    tmp_8.uv_1 = [tmp_9, tmp_10, new Float32Array([-11.0, 3.4, -26.0])];
  }
  protoOf(Companion_15).vv = function (a, b, t) {
    var o = 0;
    // Inline function 'kotlin.intArrayOf' call
    var indexedObject = new Int32Array([16, 8, 0]);
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var s = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      var p = a >> s & 255;
      var q = b >> s & 255;
      o = o | numberToInt(p + (q - p | 0) * t) << s;
    }
    return o;
  };
  var Companion_instance_15;
  function Companion_getInstance_15() {
    if (Companion_instance_15 == null)
      new Companion_15();
    return Companion_instance_15;
  }
  function dress$side(b) {
    return b.ew_1 > 2.5 ? -1 : 1;
  }
  function dress$high(b, u, v) {
    var tmp0 = -5.0 - 0.14 + 0.13 * b.gw_1 * (1 - (u * u + v * v) / 2.06);
    // Inline function 'kotlin.comparisons.maxOf' call
    var b_0 = -5.0 - 0.12 + 0.185 * b.gw_1 * (1 - (u * u + (v + 0.1) * (v + 0.1)) / 1.035);
    return Math.max(tmp0, b_0);
  }
  function dress$stand(this$0, m, b, u, v, s, c, yaw, bob) {
    bob = bob === VOID ? 0.0 : bob;
    return put_0(this$0, m, b.ew_1 + dress$side(b) * u * b.gw_1, dress$high(b, u, v) + bob, b.fw_1 + v * b.gw_1, s, c, yaw, VOID, bob);
  }
  function dress$mark(this$0, b, u, v, s, rgb, kind, a, up) {
    up = up === VOID ? 0.0 : up;
    var tmp0 = this$0.uu_1;
    // Inline function 'kotlin.collections.plusAssign' call
    var element = new Stain(b.ew_1 + dress$side(b) * u * b.gw_1, dress$high(b, u, v) + 0.16 + up, b.fw_1 + v * b.gw_1, s, rgb, kind, a);
    tmp0.e(element);
  }
  function Bay(skin, seed) {
    Companion_getInstance_15();
    this.ru_1 = skin;
    this.su_1 = ArrayList_init_$Create$();
    this.tu_1 = ArrayList_init_$Create$();
    this.uu_1 = ArrayList_init_$Create$();
    this.vu_1 = ArrayList_init_$Create$();
    this.wu_1 = this.ru_1.sh_1;
    var tmp = this;
    var tmp0 = multiply(numberToLong(seed), new Long(31, 0));
    // Inline function 'kotlin.Long.plus' call
    var other = this.wu_1;
    var tmp$ret$0 = add(tmp0, fromInt(other));
    tmp.xu_1 = new SplittableRandom(tmp$ret$0);
    this.yu_1 = this.ru_1.rh_1;
    var low = this.ru_1.uh_1 === 1.0 || this.ru_1.uh_1 === 0.0 ? 1.0 : 0.55;
    var inductionVariable = -4;
    if (inductionVariable <= 4)
      do {
        var k = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        put_0(this, 'hill', k * 24.0 + f(this, -6.0, 6.0), -5.0 - 0.3, f(this, -104.0, -92.0), f(this, 17.0, 24.0), Companion_getInstance_15().vv(this.yu_1.iv_1, this.yu_1.cv_1, 0.42), VOID, f(this, 0.14, 0.27) * low);
        if (!((k % 2 | 0) === 0)) {
          put_0(this, 'hill', k * 17.0 + f(this, -4.0, 4.0), -5.0 - 0.3, f(this, -78.0, -70.0), f(this, 10.0, 15.0), Companion_getInstance_15().vv(this.yu_1.iv_1, this.yu_1.cv_1, 0.15), VOID, f(this, 0.17, 0.3) * low);
        }
      }
       while (inductionVariable <= 4);
    island(this, -7.4 + f(this, -0.6, 0.6), -15.0, 5.2, true);
    island(this, 9.4 + f(this, -0.8, 0.8), -23.0, 6.4, true);
    island(this, -19.0, -31.0, 8.0, false);
    island(this, 23.0, -36.0, 9.0, false);
    island(this, -14.5, -3.0, 4.2, true);
    island(this, 16.0, -5.0, 4.6, false);
    island(this, 1.5 + f(this, -1.0, 1.0), -46.0, 6.0, false);
    var inductionVariable_0 = 0;
    if (inductionVariable_0 <= 4)
      do {
        var k_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var s = this.xu_1.iw() ? 1 : -1;
        put_0(this, 'rock', s * f(this, 4.6, 7.4), -5.0 - 0.12, f(this, -9.0, 3.0), f(this, 0.7, 1.4), this.yu_1.hv_1);
        if (k_0 < 2) {
          var tmp0_0 = this.tu_1;
          // Inline function 'kotlin.collections.plusAssign' call
          var element = new Ring(last(this.su_1).kw_1, last(this.su_1).mw_1, last(this.su_1).ow_1 * 0.62, f(this, 0.0, 1.0));
          tmp0_0.e(element);
        }
      }
       while (inductionVariable_0 <= 4);
    put_0(this, 'boat', 5.6, -5.0 - 0.1, -10.5, 1.25, 16777215, 1.9, VOID, 1.0);
    put_0(this, 'buoy', -3.9, -5.0, -4.5, 0.9, 16777215, VOID, VOID, 1.4);
    put_0(this, 'buoy', 4.4, -5.0, 1.5, 0.8, 16777215, VOID, VOID, 1.2);
    put_0(this, 'boat', -12.5, -5.0 - 0.1, -21.0, 1.3, 16777215, -1.1, VOID, 0.8);
    var inductionVariable_1 = 0;
    if (inductionVariable_1 <= 3)
      do {
        var k_1 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        put_0(this, 'gull', f(this, -6.0, 6.0), f(this, 3.0, 8.0), f(this, -22.0, -8.0), f(this, 0.8, 1.1), 16777215, f(this, 0.0, 6.28), VOID, -1.0);
      }
       while (inductionVariable_1 <= 3);
    // Inline function 'kotlin.text.isNotEmpty' call
    var this_0 = this.ru_1.qh_1;
    if (charSequenceLength(this_0) > 0) {
      dress(this);
    }
  }
  function Prop(kind, x, y, z, yaw, scale, rgb, high, bob) {
    high = high === VOID ? 1.0 : high;
    bob = bob === VOID ? 0.0 : bob;
    this.jw_1 = kind;
    this.kw_1 = x;
    this.lw_1 = y;
    this.mw_1 = z;
    this.nw_1 = yaw;
    this.ow_1 = scale;
    this.pw_1 = rgb;
    this.qw_1 = high;
    this.rw_1 = bob;
  }
  function Stain(x, y, z, size, rgb, kind, a) {
    this.sw_1 = x;
    this.tw_1 = y;
    this.uw_1 = z;
    this.vw_1 = size;
    this.ww_1 = rgb;
    this.xw_1 = kind;
    this.yw_1 = a;
  }
  function Ring(x, z, r, t) {
    this.ew_1 = x;
    this.fw_1 = z;
    this.gw_1 = r;
    this.hw_1 = t;
  }
  var properties_initialized_Bay_kt_kjjv06;
  function _init_properties_Bay_kt__n9wyg8() {
    if (!properties_initialized_Bay_kt_kjjv06) {
      properties_initialized_Bay_kt_kjjv06 = true;
      PROPS = listOf_0(['dome', 'hill', 'palm', 'rock', 'boat', 'parasol', 'pine', 'snowpine', 'bush', 'snowbush', 'flowers', 'castle', 'ball', 'mushroom', 'lamp', 'tent', 'fire', 'pumpkin', 'snowman', 'tree', 'buoy', 'gull', 'fir']);
      FEAST = listOf_0(['lantern', 'fanous', 'blossom', 'tetset', 'bunting', 'lights', 'pole', 'jack', 'ghost', 'blooms', 'candle', 'diya', 'drum', 'tray', 'egg', 'sabzeh', 'bucket', 'starlamp', 'heart', 'kite', 'gift', 'hay']);
      ALL = plus(get_PROPS(), get_FEAST());
    }
  }
  function f_0($this, a, b) {
    return a + (b - a) * $this.sx_1.k9();
  }
  function add_0($this, k, px, py, pz, ax, ay, az, t, a, b, c, al, g, d, sp) {
    al = al === VOID ? 1.0 : al;
    g = g === VOID ? 0.0 : g;
    d = d === VOID ? 0.0 : d;
    sp = sp === VOID ? 0.0 : sp;
    var i = $this.rx_1;
    $this.rx_1 = ($this.rx_1 + 1 | 0) % $this.zw_1 | 0;
    $this.ox_1[i] = k;
    $this.ax_1[i] = px;
    $this.bx_1[i] = py;
    $this.cx_1[i] = pz;
    $this.dx_1[i] = ax;
    $this.ex_1[i] = ay;
    $this.fx_1[i] = az;
    $this.gx_1[i] = 0.0;
    $this.hx_1[i] = t;
    $this.ix_1[i] = a;
    $this.jx_1[i] = b;
    $this.kx_1[i] = c;
    $this.lx_1[i] = al;
    $this.px_1[i] = g;
    $this.qx_1[i] = d;
    $this.mx_1[i] = f_0($this, 0.0, 6.28);
    $this.nx_1[i] = sp;
  }
  function smoke($this, px, py, pz, count, spread, size, c, up) {
    c = c === VOID ? 16777215 : c;
    up = up === VOID ? 1.2 : up;
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < count)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a = f_0($this, 0.0, 6.28);
        var v = f_0($this, 0.3, 1.0) * spread;
        // Inline function 'kotlin.math.cos' call
        var tmp = px + Math.cos(a) * 0.12;
        // Inline function 'kotlin.math.sin' call
        var tmp_0 = pz + Math.sin(a) * 0.12;
        // Inline function 'kotlin.math.cos' call
        var tmp_1 = Math.cos(a) * v;
        var tmp_2 = f_0($this, 0.3, 1.0) * up;
        // Inline function 'kotlin.math.sin' call
        var tmp$ret$5 = Math.sin(a);
        add_0($this, 0, tmp, py, tmp_0, tmp_1, tmp_2, tmp$ret$5 * v, f_0($this, 0.35, 0.7), size * f_0($this, 0.4, 0.6), size * f_0($this, 0.9, 1.3), c, 0.95, -0.4, 3.2, f_0($this, -1.0, 1.0));
      }
       while (inductionVariable < count);
  }
  function stars($this, px, py, pz, count, speed, size, c) {
    c = c === VOID ? 16766774 : c;
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < count)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a = f_0($this, 0.0, 6.28);
        var v = f_0($this, 0.5, 1.0) * speed;
        // Inline function 'kotlin.math.cos' call
        var tmp = Math.cos(a) * v;
        var tmp_0 = f_0($this, 0.5, 1.1) * speed;
        // Inline function 'kotlin.math.sin' call
        var tmp$ret$3 = Math.sin(a);
        add_0($this, 1, px, py, pz, tmp, tmp_0, tmp$ret$3 * v * 0.8, f_0($this, 0.5, 0.85), size * f_0($this, 0.7, 1.1), 0.0, c, 1.0, 13.0, 1.4, f_0($this, -7.0, 7.0));
      }
       while (inductionVariable < count);
  }
  function paper($this, px, py, pz, count, speed, up, c, size, t) {
    c = c === VOID ? -1 : c;
    size = size === VOID ? 0.16 : size;
    t = t === VOID ? 1.3 : t;
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < count)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a = f_0($this, 0.0, 6.28);
        var v = f_0($this, 0.2, 1.0) * speed;
        // Inline function 'kotlin.math.cos' call
        var tmp = Math.cos(a) * v;
        var tmp_0 = f_0($this, 0.5, 1.1) * up;
        // Inline function 'kotlin.math.sin' call
        var tmp_1 = Math.sin(a) * v;
        var tmp_2 = f_0($this, 0.7, 1.3) * t;
        var tmp_3 = size * f_0($this, 0.8, 1.2);
        var tmp_4 = size * 0.4;
        var tmp_5;
        if (c >= 0) {
          tmp_5 = c;
        } else {
          // Inline function 'kotlin.collections.isNotEmpty' call
          // Inline function 'kotlin.collections.isEmpty' call
          if (!($this.wx_1.xi_1.length === 0)) {
            tmp_5 = $this.wx_1.xi_1[$this.sx_1.q($this.wx_1.xi_1.length)];
          } else {
            tmp_5 = get_PAINT()[$this.sx_1.q(8)];
          }
        }
        add_0($this, 2, px, py, pz, tmp, tmp_0, tmp_1, tmp_2, tmp_3, tmp_4, tmp_5, 1.0, 14.0, 1.2, f_0($this, -9.0, 9.0));
      }
       while (inductionVariable < count);
  }
  function drops($this, px, pz, count, k) {
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < count)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a = f_0($this, 0.0, 6.28);
        var v = f_0($this, 0.4, 1.3) * (1 + k);
        // Inline function 'kotlin.math.cos' call
        var tmp = px + Math.cos(a) * 0.2;
        // Inline function 'kotlin.math.sin' call
        var tmp_0 = pz + Math.sin(a) * 0.2;
        // Inline function 'kotlin.math.cos' call
        var tmp_1 = Math.cos(a) * v;
        var tmp_2 = f_0($this, 3.4, 6.6) * (0.7 + 0.3 * k);
        // Inline function 'kotlin.math.sin' call
        var tmp$ret$5 = Math.sin(a);
        add_0($this, 5, tmp, -5.0, tmp_0, tmp_1, tmp_2, tmp$ret$5 * v, f_0($this, 0.45, 0.8), f_0($this, 0.07, 0.14) * (1 + 0.3 * k), 0.03, $this.vx_1, 0.95, 17.0, 0.4);
      }
       while (inductionVariable < count);
  }
  function burst($this, px, py, pz, c) {
    add_0($this, 3, px, py, pz, 0.0, 0.0, 0.0, 0.3, 1.0, 4.0, c, 0.9);
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < 30)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a = f_0($this, 0.0, 6.28);
        var u = f_0($this, -1.0, 1.0);
        var v = f_0($this, 4.6, 6.0);
        // Inline function 'kotlin.math.sqrt' call
        var x = 1 - u * u;
        var q = Math.sqrt(x);
        // Inline function 'kotlin.math.cos' call
        var tmp = Math.cos(a) * q * v;
        var tmp_0 = u * v + 1.0;
        // Inline function 'kotlin.math.sin' call
        var tmp$ret$4 = Math.sin(a);
        add_0($this, 1, px, py, pz, tmp, tmp_0, tmp$ret$4 * q * v, f_0($this, 0.9, 1.3), f_0($this, 0.2, 0.32), 0.0, (index % 4 | 0) === 0 ? 16777215 : c, 1.0, 4.5, 1.5, f_0($this, -4.0, 4.0));
      }
       while (inductionVariable < 30);
  }
  function Companion_16() {
    this.zx_1 = 0;
    this.ay_1 = 1;
    this.by_1 = 2;
    this.cy_1 = 3;
    this.dy_1 = 4;
    this.ey_1 = 5;
    this.fy_1 = 6;
    this.gy_1 = 7;
    this.hy_1 = -5.0;
  }
  var Companion_instance_16;
  function Companion_getInstance_16() {
    return Companion_instance_16;
  }
  function Fx() {
    this.zw_1 = 640;
    this.ax_1 = new Float32Array(this.zw_1);
    this.bx_1 = new Float32Array(this.zw_1);
    this.cx_1 = new Float32Array(this.zw_1);
    this.dx_1 = new Float32Array(this.zw_1);
    this.ex_1 = new Float32Array(this.zw_1);
    this.fx_1 = new Float32Array(this.zw_1);
    var tmp = this;
    var tmp_0 = 0;
    var tmp_1 = this.zw_1;
    var tmp_2 = new Float32Array(tmp_1);
    while (tmp_0 < tmp_1) {
      tmp_2[tmp_0] = 9.0;
      tmp_0 = tmp_0 + 1 | 0;
    }
    tmp.gx_1 = tmp_2;
    var tmp_3 = this;
    var tmp_4 = 0;
    var tmp_5 = this.zw_1;
    var tmp_6 = new Float32Array(tmp_5);
    while (tmp_4 < tmp_5) {
      tmp_6[tmp_4] = 1.0;
      tmp_4 = tmp_4 + 1 | 0;
    }
    tmp_3.hx_1 = tmp_6;
    this.ix_1 = new Float32Array(this.zw_1);
    this.jx_1 = new Float32Array(this.zw_1);
    this.kx_1 = new Int32Array(this.zw_1);
    this.lx_1 = new Float32Array(this.zw_1);
    this.mx_1 = new Float32Array(this.zw_1);
    this.nx_1 = new Float32Array(this.zw_1);
    this.ox_1 = new Int32Array(this.zw_1);
    this.px_1 = new Float32Array(this.zw_1);
    this.qx_1 = new Float32Array(this.zw_1);
    this.rx_1 = 0;
    this.sx_1 = new SplittableRandom(new Long(7, 0));
    this.tx_1 = 0.0;
    this.ux_1 = 0.0;
    this.vx_1 = 16777215;
    this.wx_1 = get_USUAL()[0];
    this.xx_1 = 0;
    this.yx_1 = 0.0;
  }
  protoOf(Fx).iy = function (q) {
    var inductionVariable = 0;
    var last = q.rp_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a = q.tp_1[i];
        var b = q.up_1[i];
        var c = q.vp_1[i];
        var tmp;
        var containsUpper = get_PAINT().length - 1 | 0;
        var containsArg = q.wp_1[i];
        if (0 <= containsArg ? containsArg <= containsUpper : false) {
          tmp = get_PAINT()[q.wp_1[i]];
        } else {
          tmp = 16777215;
        }
        var p = tmp;
        var v = q.yp_1[i];
        var m = getOrNull(Companion_getInstance_19().jy_1, q.xp_1[i]);
        switch (q.sp_1[i].r1_1) {
          case 1:
            var tmp_0 = this;
            var tmp0 = this.tx_1;
            // Inline function 'kotlin.math.max' call

            var b_0 = 0.07 + 0.06 * v;
            tmp_0.tx_1 = Math.max(tmp0, b_0);
            break;
          case 2:
            if (this.yx_1 <= 0.0) {
              this.yx_1 = 0.03;
              // Inline function 'kotlin.math.min' call
              var b_1 = v * 0.05;
              var k = Math.min(1.6, b_1);
              add_0(this, 3, a, b, c, 0.0, 0.0, 0.0, 0.14, 0.3 + 0.5 * k, 0.8 + 1.2 * k, 16774860, 0.9);
              if (v > 9) {
                smoke(this, a, b, c, 2, 1.8, 0.34 + 0.2 * k);
                stars(this, a, b, c, numberToInt(2 + 2 * k), 3.6, 0.2);
                if (equals(m, Mat_WOOD_getInstance()) || equals(m, Mat_PLANK_getInstance())) {
                  paper(this, a, b, c, 3, 3.0, 4.0, 14262374, 0.09, 0.5);
                }
              }
            }

            break;
          case 3:
            var g = equals(m, Mat_ICE_getInstance()) ? 12905727 : 12579839;
            add_0(this, 3, a, b, c, 0.0, 0.0, 0.0, 0.2, 0.4, 1.6, 16777215);
            // Inline function 'kotlin.math.min' call

            var tmp$ret$2 = Math.min(1.0, v);
            paper(this, a, b, c, numberToInt(10 + 14 * tmp$ret$2), 4.2, 5.0, g, 0.15, 0.7);
            stars(this, a, b, c, 3, 3.0, 0.18, 15269119);
            break;
          case 4:
            smoke(this, a, b, c, 1, 0.9, 0.42, p, 0.6);
            paper(this, a, b, c, 5, 3.0, 4.6, p, 0.13, 0.7);
            if (v < 6) {
              add_0(this, 6, a, b, c, 0.0, 0.0, 0.0, 0.32, 0.3, 1.1, 16777215, 0.8);
            }

            break;
          case 5:
            add_0(this, 3, a, b, c, 0.0, 0.0, 0.0, 0.26, 1.2, 4.6, 16771488);
            add_0(this, 6, a, b, c, 0.0, 0.0, 0.0, 0.4, 0.6, v * 1.5, 16774088, 0.9);
            smoke(this, a, b, c, 7, 6.2, 0.8, 8157334, 3.2);
            smoke(this, a, b, c, 9, 5.6, 0.85, 16747060, 2.6);
            smoke(this, a, b, c, 6, 3.2, 0.75, 16766046, 1.8);
            stars(this, a, b, c, 9, 7.0, 0.3, 16761404);
            var tmp_1 = this;
            // Inline function 'kotlin.math.max' call

            var a_0 = this.tx_1;
            tmp_1.tx_1 = Math.max(a_0, 0.3);
            break;
          case 6:
            var tmp_2 = numberToInt(5 + 5 * v);
            // Inline function 'kotlin.math.min' call

            var tmp$ret$4 = Math.min(1.4, v);
            drops(this, a, c, tmp_2, tmp$ret$4);
            add_0(this, 4, a, -5.0 + 0.06, c, 0.0, 0.0, 0.0, 0.75, 0.2, 1.1 + 0.9 * v, this.vx_1, 0.9);
            add_0(this, 4, a, -5.0 + 0.05, c, 0.0, 0.0, 0.0, 1.1, 0.1, 1.7 + 1.2 * v, this.vx_1, 0.5);
            smoke(this, a, -5.0 + 0.1, c, 2, 1.2, 0.4 + 0.2 * v, this.vx_1, 1.4);
            break;
          case 7:
            smoke(this, a, b, c, 3, 1.0, 0.4, p);
            break;
          case 8:
            paper(this, a, b, c, 3, 1.6, 3.4, 10216703, 0.08, 0.5);
            break;
          case 9:
            smoke(this, a, b, c, 5, 2.0, 0.5);
            break;
          case 20:
            stars(this, a, b + 0.3, c, 2, 2.6, 0.22);
            break;
          case 12:
            this.ux_1 = 1.7;
            break;
          default:
            break;
        }
      }
       while (inductionVariable < last);
  };
  protoOf(Fx).ky = function (px, py, pz, dx, dy, dz) {
    add_0(this, 3, px, py, pz, dx * 2, dy * 2, dz * 2, 0.12, 0.5, 1.7, 16771488);
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < 9)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var k = f_0(this, 1.5, 7.0);
        var s = f_0(this, -1.0, 1.0);
        var u = f_0(this, -1.0, 1.0);
        add_0(this, 0, px, py, pz, dx * k + s, dy * k + u, dz * k, f_0(this, 0.3, 0.65), f_0(this, 0.14, 0.24), f_0(this, 0.42, 0.7), this.wx_1.wi_1 ? 12446719 : 16777215, 0.8, -0.6, 4.4, f_0(this, -1.0, 1.0));
      }
       while (inductionVariable < 9);
    if (this.wx_1.wi_1) {
      // Inline function 'kotlin.repeat' call
      var inductionVariable_0 = 0;
      if (inductionVariable_0 < 10)
        do {
          var index_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var k_0 = f_0(this, 2.0, 6.0);
          add_0(this, 5, px, py, pz, dx * k_0 + f_0(this, -1.4, 1.4), dy * k_0 + f_0(this, 0.5, 2.6), dz * k_0, f_0(this, 0.35, 0.6), f_0(this, 0.05, 0.1), 0.02, 10216703, 0.95, 14.0, 0.5);
        }
         while (inductionVariable_0 < 10);
    }
  };
  protoOf(Fx).ly = function (px, py, pz, s) {
    var _unary__edvuaz = this.xx_1;
    this.xx_1 = _unary__edvuaz + 1 | 0;
    var n = _unary__edvuaz;
    var c = this.wx_1.ui_1[n % this.wx_1.ui_1.length | 0];
    if (this.wx_1.wi_1) {
      add_0(this, 5, px + f_0(this, -0.1, 0.1), py + f_0(this, -0.1, 0.1), pz, f_0(this, -0.5, 0.5), f_0(this, -0.2, 0.8), f_0(this, -0.5, 0.5), 0.4, 0.09, 0.02, c, 0.95, 13.0, 0.4);
    } else if (this.wx_1.vi_1 > 0 && (n % this.wx_1.vi_1 | 0) === (this.wx_1.vi_1 - 1 | 0)) {
      add_0(this, 1, px, py, pz, f_0(this, -0.5, 0.5), f_0(this, -0.2, 0.7), 0.0, 0.45, s * 0.8, 0.0, c, 1.0, 2.0, 0.5, f_0(this, -6.0, 6.0));
    } else {
      add_0(this, 0, px, py, pz, 0.0, 0.2, 0.0, 0.3, s, s * 0.35, c, 0.55);
    }
  };
  protoOf(Fx).my = function (dt) {
    var tmp = this;
    var tmp_0 = this.tx_1;
    // Inline function 'kotlin.math.exp' call
    var x = -dt * 10.0;
    tmp.tx_1 = tmp_0 * Math.exp(x);
    this.yx_1 = this.yx_1 - dt;
    if (this.ux_1 > 0.0) {
      var was = this.ux_1;
      this.ux_1 = this.ux_1 - dt;
      if (!(numberToInt(was * 9) === numberToInt(this.ux_1 * 9))) {
        paper(this, -3.4, -1.0, 4.0, 8, 4.0, 15.0, -1, 0.17);
        paper(this, 3.4, -1.0, 4.0, 8, 4.0, 15.0, -1, 0.17);
        stars(this, f_0(this, -2.4, 2.4), f_0(this, 1.0, 5.0), 1.0, 3, 4.0, 0.34, this.wx_1.yi_1);
        var t = 15 - numberToInt(was * 9) | 0;
        if (this.wx_1.zi_1 > 0 && (t % 4 | 0) === 1 && (t / 4 | 0) < this.wx_1.zi_1) {
          // Inline function 'kotlin.floatArrayOf' call
          var tmp_1 = (new Float32Array([-3.0, 3.0, 0.0]))[t / 4 | 0];
          var tmp_2 = 5.5 + (t / 4 | 0) * 0.7;
          var tmp_3 = -5.0;
          var tmp_4;
          // Inline function 'kotlin.collections.isEmpty' call
          if (this.wx_1.xi_1.length === 0) {
            tmp_4 = get_PAINT();
          } else {
            tmp_4 = this.wx_1.xi_1;
          }
          var tmp_5 = tmp_4;
          var tmp_6 = t / 4 | 0;
          var tmp_7;
          // Inline function 'kotlin.collections.isEmpty' call
          if (this.wx_1.xi_1.length === 0) {
            tmp_7 = 8;
          } else {
            tmp_7 = this.wx_1.xi_1.length;
          }
          burst(this, tmp_1, tmp_2, tmp_3, tmp_5[tmp_6 % tmp_7 | 0]);
        }
        var tmp_8;
        // Inline function 'kotlin.collections.isNotEmpty' call
        // Inline function 'kotlin.collections.isEmpty' call
        if (!(this.wx_1.aj_1.length === 0)) {
          tmp_8 = t < 10;
        } else {
          tmp_8 = false;
        }
        if (tmp_8) {
          // Inline function 'kotlin.intArrayOf' call
          var indexedObject = new Int32Array([-1, 1]);
          var inductionVariable = 0;
          var last = indexedObject.length;
          while (inductionVariable < last) {
            var s = indexedObject[inductionVariable];
            inductionVariable = inductionVariable + 1 | 0;
            add_0(this, 0, s * 3.4 + f_0(this, -0.5, 0.5), f_0(this, -1.4, 0.0), 2.4, (-s | 0) * f_0(this, 0.4, 1.6), f_0(this, 3.0, 6.0), f_0(this, -1.0, 1.0), f_0(this, 1.0, 1.5), 0.4, f_0(this, 1.0, 1.5), this.wx_1.aj_1[(imul(t, 2) + ((s + 1 | 0) / 2 | 0) | 0) % this.wx_1.aj_1.length | 0], 0.7, 1.0, 1.1, f_0(this, -1.0, 1.0));
          }
        }
        var tmp_9;
        // Inline function 'kotlin.collections.isNotEmpty' call
        // Inline function 'kotlin.collections.isEmpty' call
        if (!(this.wx_1.bj_1.length === 0)) {
          tmp_9 = t < 10;
        } else {
          tmp_9 = false;
        }
        if (tmp_9) {
          // Inline function 'kotlin.intArrayOf' call
          var indexedObject_0 = new Int32Array([-1, 1]);
          var inductionVariable_0 = 0;
          var last_0 = indexedObject_0.length;
          while (inductionVariable_0 < last_0) {
            var s_0 = indexedObject_0[inductionVariable_0];
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            add_0(this, 7, s_0 * 3.4, -1.0, 3.4, (-s_0 | 0) * f_0(this, 0.4, 3.0), f_0(this, 6.0, 11.0), f_0(this, -1.0, 1.0), f_0(this, 1.6, 2.4), f_0(this, 0.16, 0.24), 0.1, this.wx_1.bj_1[this.sx_1.q(this.wx_1.bj_1.length)], 1.0, 7.0, 1.2, f_0(this, -5.0, 5.0));
          }
        }
      }
    }
    var inductionVariable_1 = 0;
    var last_1 = this.zw_1;
    if (inductionVariable_1 < last_1)
      do {
        var i = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        if (this.gx_1[i] < this.hx_1[i]) {
          var _array__4zh2yp = this.gx_1;
          _array__4zh2yp[i] = _array__4zh2yp[i] + dt;
          // Inline function 'kotlin.math.exp' call
          var x_0 = -this.qx_1[i] * dt;
          var d = Math.exp(x_0);
          var _array__4zh2yp_0 = this.dx_1;
          _array__4zh2yp_0[i] = _array__4zh2yp_0[i] * d;
          var _array__4zh2yp_1 = this.fx_1;
          _array__4zh2yp_1[i] = _array__4zh2yp_1[i] * d;
          this.ex_1[i] = this.ex_1[i] * d - this.px_1[i] * dt;
          var _array__4zh2yp_2 = this.ax_1;
          _array__4zh2yp_2[i] = _array__4zh2yp_2[i] + this.dx_1[i] * dt;
          var _array__4zh2yp_3 = this.bx_1;
          _array__4zh2yp_3[i] = _array__4zh2yp_3[i] + this.ex_1[i] * dt;
          var _array__4zh2yp_4 = this.cx_1;
          _array__4zh2yp_4[i] = _array__4zh2yp_4[i] + this.fx_1[i] * dt;
          var _array__4zh2yp_5 = this.mx_1;
          _array__4zh2yp_5[i] = _array__4zh2yp_5[i] + this.nx_1[i] * dt;
          if (this.bx_1[i] < -5.0 && !(this.ox_1[i] === 4)) {
            var tmp0 = this.gx_1[i];
            // Inline function 'kotlin.math.max' call
            var b = this.hx_1[i] * 0.86;
            var tmp$ret$11 = Math.max(tmp0, b);
            this.gx_1[i] = tmp$ret$11;
          }
        }
      }
       while (inductionVariable_1 < last_1);
  };
  protoOf(Fx).ny = function (b) {
    var inductionVariable = 0;
    var last = this.zw_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (this.gx_1[i] < this.hx_1[i]) {
          var t = this.gx_1[i] / this.hx_1[i];
          var k = this.ox_1[i];
          var tmp;
          switch (k) {
            case 0:
              tmp = 1 - (1 - t) * (1 - t);
              break;
            case 1:
              tmp = t * t * t;
              break;
            case 2:
            case 5:
            case 7:
              // Inline function 'kotlin.math.max' call

              var b_0 = t * 4 - 3;
              tmp = Math.max(0.0, b_0);
              break;
            default:
              tmp = 1 - (1 - t) * (1 - t) * (1 - t);
              break;
          }
          var grow = tmp;
          var s = this.ix_1[i] + (this.jx_1[i] - this.ix_1[i]) * grow;
          var tmp_0 = this.lx_1[i];
          var tmp_1;
          switch (k) {
            case 0:
              // Inline function 'kotlin.math.min' call

              var b_1 = (1 - t) * 1.6;
              tmp_1 = 0.78 * Math.min(1.0, b_1);
              break;
            case 3:
              tmp_1 = 1 - t;
              break;
            case 4:
            case 6:
              tmp_1 = 1 - t * t;
              break;
            default:
              // Inline function 'kotlin.math.min' call

              var b_2 = (1 - t) * 6;
              tmp_1 = Math.min(1.0, b_2);
              break;
          }
          var a = tmp_0 * tmp_1;
          var tmp_2 = this.ax_1[i];
          var tmp_3 = this.bx_1[i];
          var tmp_4 = this.cx_1[i];
          var tmp_5 = red(this.kx_1[i]);
          var tmp_6 = green(this.kx_1[i]);
          var tmp_7 = blue(this.kx_1[i]);
          var tmp_8 = this.mx_1[i];
          // Inline function 'kotlin.let' call
          var it = k === 5 ? 8.0 : k === 7 ? 7.0 : k === 6 ? 10.0 : k;
          var tmp$ret$3 = it === 10.0 ? 4.4 : it;
          b.ty(tmp_2, tmp_3, tmp_4, s, tmp_5, tmp_6, tmp_7, a, tmp_8, tmp$ret$3, t, this.gx_1[i] * 9.0 + i);
        }
      }
       while (inductionVariable < last);
  };
  protoOf(Fx).o2 = function () {
    fill(this.gx_1, 9.0);
    this.tx_1 = 0.0;
    this.ux_1 = 0.0;
  };
  function Glyphs() {
    this.uy_1 = 10;
    this.vy_1 = 11;
    this.wy_1 = 12;
    this.xy_1 = 13;
    this.yy_1 = 14;
    this.zy_1 = 15;
    this.az_1 = 16;
    this.bz_1 = 17;
    this.cz_1 = 18;
    this.dz_1 = 24;
    this.ez_1 = 0.4883;
    this.fz_1 = 0.125;
    this.gz_1 = 9.765625E-4;
  }
  protoOf(Glyphs).hz = function (b, i, x, y, z, size, color, alpha, ox, oy, ground) {
    var u = (i % 8 | 0) * 0.125;
    var v = (i / 8 | 0) * 0.125;
    b.iz(x, y, z, ground ? 1.0 : 0.0, ox, oy, size, size, u + 9.765625E-4, v + 9.765625E-4, u + 0.125 - 9.765625E-4, v + 0.125 - 9.765625E-4, red(color), green(color), blue(color), alpha);
  };
  protoOf(Glyphs).jz = function (b, i, x, y, z, size, color, alpha, ox, oy, ground, $super) {
    color = color === VOID ? 16777215 : color;
    alpha = alpha === VOID ? 1.0 : alpha;
    ox = ox === VOID ? 0.0 : ox;
    oy = oy === VOID ? 0.0 : oy;
    ground = ground === VOID ? false : ground;
    var tmp;
    if ($super === VOID) {
      this.hz(b, i, x, y, z, size, color, alpha, ox, oy, ground);
      tmp = Unit_instance;
    } else {
      tmp = $super.hz.call(this, b, i, x, y, z, size, color, alpha, ox, oy, ground);
    }
    return tmp;
  };
  var Glyphs_instance;
  function Glyphs_getInstance() {
    return Glyphs_instance;
  }
  var static_init_called_4;
  function static_init_4() {
    if (static_init_called_4)
      return Unit_instance;
    static_init_called_4 = true;
    Blend_NONE_instance = new Blend('NONE', 0);
    Blend_ALPHA_instance = new Blend('ALPHA', 1);
    Blend_PREMULTIPLIED_instance = new Blend('PREMULTIPLIED', 2);
  }
  var Blend_NONE_instance;
  var Blend_ALPHA_instance;
  var Blend_PREMULTIPLIED_instance;
  function Blend(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  var static_init_called_5;
  function static_init_5() {
    if (static_init_called_5)
      return Unit_instance;
    static_init_called_5 = true;
    Cull_NONE_instance = new Cull('NONE', 0);
    Cull_BACK_instance = new Cull('BACK', 1);
    Cull_FRONT_instance = new Cull('FRONT', 2);
  }
  var Cull_NONE_instance;
  var Cull_BACK_instance;
  var Cull_FRONT_instance;
  function Cull(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function Batch(shape, shadow) {
    shadow = shadow === VOID ? null : shadow;
    this.oy_1 = shape;
    this.py_1 = shadow;
    this.qy_1 = new Float32Array(512);
    this.ry_1 = 0;
    this.sy_1 = 0;
  }
  protoOf(Batch).iz = function (x, y, z, yaw, scale, pitch, roll, squash, r, g, b, glow, p0, p1, p2, p3) {
    if (imul(this.ry_1, 16) === this.qy_1.length)
      this.qy_1 = copyOf_1(this.qy_1, imul(this.qy_1.length, 2));
    var d = this.qy_1;
    var _unary__edvuaz = this.ry_1;
    this.ry_1 = _unary__edvuaz + 1 | 0;
    var o = imul(_unary__edvuaz, 16);
    d[o] = x;
    d[o + 1 | 0] = y;
    d[o + 2 | 0] = z;
    d[o + 3 | 0] = yaw;
    d[o + 4 | 0] = scale;
    d[o + 5 | 0] = pitch;
    d[o + 6 | 0] = roll;
    d[o + 7 | 0] = squash;
    d[o + 8 | 0] = r;
    d[o + 9 | 0] = g;
    d[o + 10 | 0] = b;
    d[o + 11 | 0] = glow;
    d[o + 12 | 0] = p0;
    d[o + 13 | 0] = p1;
    d[o + 14 | 0] = p2;
    d[o + 15 | 0] = p3;
  };
  protoOf(Batch).ty = function (x, y, z, yaw, scale, pitch, roll, squash, r, g, b, glow, p0, p1, p2, p3, $super) {
    scale = scale === VOID ? 1.0 : scale;
    pitch = pitch === VOID ? 0.0 : pitch;
    roll = roll === VOID ? 0.0 : roll;
    squash = squash === VOID ? 0.0 : squash;
    r = r === VOID ? 1.0 : r;
    g = g === VOID ? 1.0 : g;
    b = b === VOID ? 1.0 : b;
    glow = glow === VOID ? 0.0 : glow;
    p0 = p0 === VOID ? 0.0 : p0;
    p1 = p1 === VOID ? 0.0 : p1;
    p2 = p2 === VOID ? 0.0 : p2;
    p3 = p3 === VOID ? 0.0 : p3;
    var tmp;
    if ($super === VOID) {
      this.iz(x, y, z, yaw, scale, pitch, roll, squash, r, g, b, glow, p0, p1, p2, p3);
      tmp = Unit_instance;
    } else {
      tmp = $super.iz.call(this, x, y, z, yaw, scale, pitch, roll, squash, r, g, b, glow, p0, p1, p2, p3);
    }
    return tmp;
  };
  function Program(gpu, vs, fs) {
    this.kz_1 = gpu;
    this.lz_1 = this.kz_1.nz(vs, fs);
    this.mz_1 = HashMap_init_$Create$();
  }
  protoOf(Program).oz = function () {
    return this.kz_1.pz(this.lz_1);
  };
  protoOf(Program).rt = function (n) {
    // Inline function 'kotlin.collections.getOrPut' call
    var this_0 = this.mz_1;
    var value = this_0.o1(n);
    var tmp;
    if (value == null) {
      var answer = this.kz_1.qz(this.lz_1, n);
      this_0.i3(n, answer);
      tmp = answer;
    } else {
      tmp = value;
    }
    return tmp;
  };
  function int_0($this, b, o) {
    return b[o] & 255 | (b[o + 1 | 0] & 255) << 8 | (b[o + 2 | 0] & 255) << 16 | b[o + 3 | 0] << 24;
  }
  function Companion_17() {
    this.rz_1 = 24;
  }
  protoOf(Companion_17).sz = function (gpu, b) {
    return new Shape(gpu, b, int_0(this, b, 4), int_0(this, b, 8));
  };
  var Companion_instance_17;
  function Companion_getInstance_17() {
    return Companion_instance_17;
  }
  function Shape(gpu, data, vertices, indices) {
    this.tz_1 = gpu;
    this.uz_1 = indices;
    this.vz_1 = this.tz_1.wz(data, 12, imul(vertices, 24), 12 + imul(vertices, 24) | 0, imul(this.uz_1, 2));
  }
  protoOf(Shape).xz = function () {
    return this.tz_1.yz(this.vz_1);
  };
  function M4() {
  }
  protoOf(M4).zz = function (o, a, b) {
    var inductionVariable = 0;
    if (inductionVariable <= 3)
      do {
        var c = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 <= 3)
          do {
            var r = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            o[imul(c, 4) + r | 0] = a[r] * b[imul(c, 4)] + a[4 + r | 0] * b[imul(c, 4) + 1 | 0] + a[8 + r | 0] * b[imul(c, 4) + 2 | 0] + a[12 + r | 0] * b[imul(c, 4) + 3 | 0];
          }
           while (inductionVariable_0 <= 3);
      }
       while (inductionVariable <= 3);
  };
  protoOf(M4).a10 = function (o, ex, ey, ez, tx, ty, tz, ux, uy, uz) {
    var fx = tx - ex;
    var fy = ty - ey;
    var fz = tz - ez;
    // Inline function 'kotlin.math.sqrt' call
    var x = fx * fx + fy * fy + fz * fz;
    var l = 1 / Math.sqrt(x);
    fx = fx * l;
    fy = fy * l;
    fz = fz * l;
    var sx = fy * uz - fz * uy;
    var sy = fz * ux - fx * uz;
    var sz = fx * uy - fy * ux;
    // Inline function 'kotlin.math.sqrt' call
    var x_0 = sx * sx + sy * sy + sz * sz;
    var k = 1 / Math.sqrt(x_0);
    sx = sx * k;
    sy = sy * k;
    sz = sz * k;
    var vx = sy * fz - sz * fy;
    var vy = sz * fx - sx * fz;
    var vz = sx * fy - sy * fx;
    o[0] = sx;
    o[1] = vx;
    o[2] = -fx;
    o[3] = 0.0;
    o[4] = sy;
    o[5] = vy;
    o[6] = -fy;
    o[7] = 0.0;
    o[8] = sz;
    o[9] = vz;
    o[10] = -fz;
    o[11] = 0.0;
    o[12] = -(sx * ex + sy * ey + sz * ez);
    o[13] = -(vx * ex + vy * ey + vz * ez);
    o[14] = fx * ex + fy * ey + fz * ez;
    o[15] = 1.0;
  };
  protoOf(M4).b10 = function (o, fovDegrees, aspect, near, far) {
    fill(o, 0.0);
    // Inline function 'kotlin.math.tan' call
    var x = fovDegrees * 3.1415927 / 360;
    var f = 1 / Math.tan(x);
    o[0] = f / aspect;
    o[5] = f;
    o[10] = (far + near) / (near - far);
    o[11] = -1.0;
    o[14] = 2 * far * near / (near - far);
  };
  protoOf(M4).c10 = function (o, l, r, b, t, near, far) {
    fill(o, 0.0);
    o[0] = 2 / (r - l);
    o[5] = 2 / (t - b);
    o[10] = -2 / (far - near);
    o[12] = -(r + l) / (r - l);
    o[13] = -(t + b) / (t - b);
    o[14] = -(far + near) / (far - near);
    o[15] = 1.0;
  };
  var M4_instance;
  function M4_getInstance() {
    return M4_instance;
  }
  function Blend_NONE_getInstance() {
    static_init_4();
    return Blend_NONE_instance;
  }
  function Blend_ALPHA_getInstance() {
    static_init_4();
    return Blend_ALPHA_instance;
  }
  function Blend_PREMULTIPLIED_getInstance() {
    static_init_4();
    return Blend_PREMULTIPLIED_instance;
  }
  function Cull_NONE_getInstance() {
    static_init_5();
    return Cull_NONE_instance;
  }
  function Cull_BACK_getInstance() {
    static_init_5();
    return Cull_BACK_instance;
  }
  function Cull_FRONT_getInstance() {
    static_init_5();
    return Cull_FRONT_instance;
  }
  function get_PAINT() {
    _init_properties_Look_kt__3w9ku7();
    return PAINT;
  }
  var PAINT;
  function get_LOOKS() {
    _init_properties_Look_kt__3w9ku7();
    return LOOKS;
  }
  var LOOKS;
  function Look(top, far, sea, deep, foam, sand, rock, hill, leaf, cloud, sun, amb, earth, plate, post, deck) {
    this.bv_1 = top;
    this.cv_1 = far;
    this.dv_1 = sea;
    this.ev_1 = deep;
    this.fv_1 = foam;
    this.gv_1 = sand;
    this.hv_1 = rock;
    this.iv_1 = hill;
    this.jv_1 = leaf;
    this.kv_1 = cloud;
    this.lv_1 = sun;
    this.mv_1 = amb;
    this.nv_1 = earth;
    this.ov_1 = plate;
    this.pv_1 = post;
    this.qv_1 = deck;
  }
  function red(_this__u8e3s4) {
    _init_properties_Look_kt__3w9ku7();
    return (_this__u8e3s4 >> 16 & 255) / 255.0;
  }
  function green(_this__u8e3s4) {
    _init_properties_Look_kt__3w9ku7();
    return (_this__u8e3s4 >> 8 & 255) / 255.0;
  }
  function blue(_this__u8e3s4) {
    _init_properties_Look_kt__3w9ku7();
    return (_this__u8e3s4 & 255) / 255.0;
  }
  var properties_initialized_Look_kt_8s0e2n;
  function _init_properties_Look_kt__3w9ku7() {
    if (!properties_initialized_Look_kt_8s0e2n) {
      properties_initialized_Look_kt_8s0e2n = true;
      // Inline function 'kotlin.intArrayOf' call
      PAINT = new Int32Array([16007247, 3376383, 3654231, 16763176, 10311669, 16747051, 16743616, 2935784, 11037768, 16054012]);
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      LOOKS = [new Look(5223669, 13496831, 3526870, 1935064, 16777215, 16310180, 12170438, 8178574, 5620844, 16777215, 16774110, 12572410, 9417928, 15983296, 14272166, 12946006), new Look(15764090, 16769190, 15900812, 10639774, 16773590, 15910032, 11831962, 12153231, 13202510, 16771282, 16768432, 14726352, 11567256, 16243124, 14199952, 12088144), new Look(4175792, 14546383, 3983522, 1474438, 16187376, 15194016, 10135452, 4171114, 3122776, 16318454, 16774866, 12050120, 8366738, 14998964, 12037258, 10384456), new Look(9288178, 15857663, 9424874, 4949193, 16777215, 15988735, 11451350, 14477560, 6272430, 16777215, 16315647, 13228282, 10334934, 15397115, 12569572, 10914686), new Look(1909848, 5923768, 3104680, 1583199, 12571903, 9343940, 6054550, 3490431, 3968928, 8094920, 14473471, 10004208, 5002388, 12173548, 8292030, 8021128)];
    }
  }
  function _get_look__d9xj0s($this) {
    return $this.pl_1.rh_1;
  }
  function _get_model__e5yfy0($this) {
    var tmp = $this.lm_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('model');
    }
  }
  function _get_block__jewopo($this) {
    var tmp = $this.mm_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('block');
    }
  }
  function _get_friend__rvcmjx($this) {
    var tmp = $this.nm_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('friend');
    }
  }
  function _get_modelShade__natkl5($this) {
    var tmp = $this.om_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('modelShade');
    }
  }
  function _get_blockShade__gr55at($this) {
    var tmp = $this.pm_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('blockShade');
    }
  }
  function _get_friendShade__mwqp1e($this) {
    var tmp = $this.qm_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('friendShade');
    }
  }
  function _get_sky__e6gplc($this) {
    var tmp = $this.rm_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('sky');
    }
  }
  function _get_water__9mx4di($this) {
    var tmp = $this.sm_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('water');
    }
  }
  function _get_blob__d4dnwu($this) {
    var tmp = $this.tm_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('blob');
    }
  }
  function _get_part__dbvu0o($this) {
    var tmp = $this.um_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('part');
    }
  }
  function _get_glyph__h1hxaz($this) {
    var tmp = $this.vm_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('glyph');
    }
  }
  function _get_sea__e6gkki($this) {
    var tmp = $this.xm_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('sea');
    }
  }
  function _get_gun__e698wh($this) {
    var tmp = $this.bn_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('gun');
    }
  }
  function _get_base__d46q3e($this) {
    var tmp = $this.cn_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('base');
    }
  }
  function _get_pier__dc0o85($this) {
    var tmp = $this.dn_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('pier');
    }
  }
  function _get_bomb__d4fje1($this) {
    var tmp = $this.en_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('bomb');
    }
  }
  function _get_balls__jl05c3($this) {
    var tmp = $this.fn_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('balls');
    }
  }
  function _get_pals__dbvpjn($this) {
    var tmp = $this.gn_1;
    if (!(tmp == null))
      return tmp;
    else {
      throwUninitializedPropertyAccessException('pals');
    }
  }
  function dress_0($this, t) {
    var tmp0_elvis_lhs = $this.sl_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      var tmp_0 = get_USUAL();
      // Inline function 'kotlin.mod' call
      var other = get_USUAL().length;
      var r = t % other | 0;
      tmp = tmp_0[r + (other & ((r ^ other) & (r | (-r | 0))) >> 31) | 0];
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var k = tmp;
    if (k === $this.pl_1)
      return Unit_instance;
    $this.pl_1 = k;
    $this.ql_1 = new Bay(k, 1);
    $this.rl_1.vx_1 = _get_look__d9xj0s($this).fv_1;
    $this.rl_1.wx_1 = k;
    if ($this.qn_1) {
      wear($this);
    }
  }
  function wear($this) {
    var _iterator__ex2g4s = $this.ql_1.su_1.f();
    while (_iterator__ex2g4s.g()) {
      var q = _iterator__ex2g4s.h();
      if ($this.ym_1[q.jw_1] == null) {
        $this.ym_1[q.jw_1] = load($this, get_ALL().n(q.jw_1));
      }
    }
    var tmp = $this;
    var tmp0_safe_receiver = $this.pl_1.ri_1;
    var tmp_0;
    if (tmp0_safe_receiver == null) {
      tmp_0 = null;
    } else {
      // Inline function 'kotlin.let' call
      // Inline function 'kotlin.collections.getOrPut' call
      var this_0 = $this.zm_1;
      var value = this_0.o1(tmp0_safe_receiver);
      var tmp_1;
      if (value == null) {
        var answer = load($this, tmp0_safe_receiver);
        this_0.i3(tmp0_safe_receiver, answer);
        tmp_1 = answer;
      } else {
        tmp_1 = value;
      }
      tmp_0 = tmp_1;
    }
    tmp.an_1 = tmp_0;
  }
  function load($this, n) {
    var s = Companion_instance_17.sz($this.ll_1, $this.ml_1(n));
    return new Batch(s, s);
  }
  function key($this, shape, a, b, c) {
    var tmp = fromInt(shape);
    var tmp_0 = new Long(4, 0);
    var tmp_1 = new Long(2048, 0);
    // Inline function 'kotlin.Long.times' call
    var this_0 = new Long(2048, 0);
    var tmp$ret$0 = multiply(this_0, fromInt(c));
    return add(tmp, multiply(tmp_0, add(numberToLong(a), multiply(tmp_1, add(numberToLong(b), tmp$ret$0)))));
  }
  function stock($this, l) {
    var _iterator__ex2g4s = plus(plus(plus($this.hn_1.h3(), $this.in_1.h3()), $this.jn_1), $this.kn_1).f();
    while (_iterator__ex2g4s.g()) {
      var b = _iterator__ex2g4s.h();
      var tmp0_safe_receiver = b.oy_1;
      if (tmp0_safe_receiver == null)
        null;
      else {
        tmp0_safe_receiver.xz();
      }
    }
    $this.hn_1.o2();
    $this.in_1.o2();
    var _iterator__ex2g4s_0 = l.qg_1.f();
    $l$loop: while (_iterator__ex2g4s_0.g()) {
      var p = _iterator__ex2g4s_0.h();
      if (p.gd_1.equals(Mat_FRIEND_getInstance()))
        continue $l$loop;
      var m = p.gd_1.equals(Mat_GLASS_getInstance()) || p.gd_1.equals(Mat_ICE_getInstance()) ? $this.in_1 : $this.hn_1;
      // Inline function 'kotlin.collections.getOrPut' call
      var key_0 = key($this, p.id_1, p.jd_1, p.kd_1, p.ld_1);
      var value = m.o1(key_0);
      var tmp;
      if (value == null) {
        var s = p.id_1 === 1 ? (new Solid()).j10(p.jd_1 / 100.0, p.kd_1 / 100.0) : (new Solid()).i10(p.jd_1 / 100.0, p.kd_1 / 100.0, p.ld_1 / 100.0);
        // Inline function 'kotlin.let' call
        var it = s.k10($this.ll_1);
        var answer = new Batch(it, it);
        m.i3(key_0, answer);
        tmp = answer;
      } else {
        tmp = value;
      }
    }
    var tmp_0 = $this;
    // Inline function 'kotlin.collections.map' call
    var this_0 = l.pg_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s_1 = this_0.f();
    while (_iterator__ex2g4s_1.g()) {
      var item = _iterator__ex2g4s_1.h();
      // Inline function 'kotlin.let' call
      var it_0 = (item.l10_1 ? (new Solid()).j10(item.p10_1 / 100.0, 0.22) : (new Solid()).r10(item.p10_1 / 100.0, 0.22, item.q10_1 / 100.0, 0.06)).k10($this.ll_1);
      var tmp$ret$6 = new Batch(it_0, it_0);
      destination.e(tmp$ret$6);
    }
    tmp_0.jn_1 = destination;
    var tmp_1 = $this;
    // Inline function 'kotlin.collections.map' call
    var this_1 = l.pg_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
    var _iterator__ex2g4s_2 = this_1.f();
    while (_iterator__ex2g4s_2.g()) {
      var item_0 = _iterator__ex2g4s_2.h();
      var tmp0 = item_0.p10_1;
      // Inline function 'kotlin.math.min' call
      var b_0 = item_0.q10_1;
      var tmp$ret$12 = Math.min(tmp0, b_0);
      var r = coerceIn(tmp$ret$12 / 100.0 * 0.42, 0.2, 0.8);
      var low = -5.0 - item_0.n10_1 / 100.0;
      var tmp_2 = new Solid();
      // Inline function 'kotlin.floatArrayOf' call
      var tmp$ret$13 = new Float32Array([r * 1.5, low - 0.5, 0.7, r * 1.5, low + 0.32, 0.8, r * 1.35, low + 0.42, 0.7, r * 0.92, low + 0.46, 0.6, r * 0.8, low + 1.4, 0.9, r * 0.8, -1.1, 0.85, r * 1.25, -0.62, 0.6, r * 1.7, -0.22 * 2 + 0.01, 0.5]);
      // Inline function 'kotlin.let' call
      var it_1 = tmp_2.s10(tmp$ret$13, 24).k10($this.ll_1);
      var tmp$ret$11 = new Batch(it_1, it_1);
      destination_0.e(tmp$ret$11);
    }
    tmp_1.kn_1 = destination_0;
  }
  function extra($this, n) {
    // Inline function 'kotlin.collections.getOrPut' call
    var this_0 = $this.km_1;
    var value = this_0.o1(n);
    var tmp;
    if (value == null) {
      var s = Companion_instance_17.sz($this.ll_1, $this.ml_1(n));
      var answer = new Batch(s, s);
      this_0.i3(n, answer);
      tmp = answer;
    } else {
      tmp = value;
    }
    return tmp;
  }
  function measure($this, l) {
    var tmp = $this;
    // Inline function 'kotlin.collections.maxOf' call
    var iterator = l.pg_1.f();
    if (!iterator.g())
      throw NoSuchElementException_init_$Create$();
    var it = iterator.h();
    var maxValue = abs_0(it.m10_1) + it.p10_1 | 0;
    while (iterator.g()) {
      var it_0 = iterator.h();
      var v = abs_0(it_0.m10_1) + it_0.p10_1 | 0;
      if (compareTo_0(maxValue, v) < 0) {
        maxValue = v;
      }
    }
    var tmp0 = maxValue;
    // Inline function 'kotlin.collections.maxOf' call
    var iterator_0 = l.qg_1.f();
    if (!iterator_0.g())
      throw NoSuchElementException_init_$Create$();
    var it_1 = iterator_0.h();
    var tmp_0 = abs_0(it_1.md_1);
    var tmp0_0 = it_1.jd_1;
    // Inline function 'kotlin.math.max' call
    var b = it_1.ld_1;
    var maxValue_0 = (tmp_0 + Math.max(tmp0_0, b) | 0) + 12 | 0;
    while (iterator_0.g()) {
      var it_2 = iterator_0.h();
      var tmp_1 = abs_0(it_2.md_1);
      var tmp0_1 = it_2.jd_1;
      // Inline function 'kotlin.math.max' call
      var b_0 = it_2.ld_1;
      var v_0 = (tmp_1 + Math.max(tmp0_1, b_0) | 0) + 12 | 0;
      if (compareTo_0(maxValue_0, v_0) < 0) {
        maxValue_0 = v_0;
      }
    }
    // Inline function 'kotlin.math.max' call
    var b_1 = maxValue_0;
    tmp.go_1 = Math.max(tmp0, b_1) / 100.0;
    if (!(l.tg_1 === 0)) {
      var tmp_2 = $this;
      var tmp0_2 = $this.go_1;
      // Inline function 'kotlin.collections.maxOf' call
      var iterator_1 = l.pg_1.f();
      if (!iterator_1.g())
        throw NoSuchElementException_init_$Create$();
      var it_3 = iterator_1.h();
      var maxValue_1 = abs_0(it_3.m10_1) + it_3.p10_1 | 0;
      while (iterator_1.g()) {
        var it_4 = iterator_1.h();
        var v_1 = abs_0(it_4.m10_1) + it_4.p10_1 | 0;
        if (compareTo_0(maxValue_1, v_1) < 0) {
          maxValue_1 = v_1;
        }
      }
      // Inline function 'kotlin.math.max' call
      var b_2 = maxValue_1 / 100.0;
      tmp_2.go_1 = Math.max(tmp0_2, b_2);
    }
    var tmp_3 = $this;
    // Inline function 'kotlin.collections.maxOf' call
    var iterator_2 = l.qg_1.f();
    if (!iterator_2.g())
      throw NoSuchElementException_init_$Create$();
    var it_5 = iterator_2.h();
    var maxValue_2 = it_5.nd_1 + it_5.kd_1 | 0;
    while (iterator_2.g()) {
      var it_6 = iterator_2.h();
      var v_2 = it_6.nd_1 + it_6.kd_1 | 0;
      if (compareTo_0(maxValue_2, v_2) < 0) {
        maxValue_2 = v_2;
      }
    }
    tmp_3.ho_1 = maxValue_2 / 100.0 + 0.2;
    var tmp_4 = $this;
    // Inline function 'kotlin.collections.minOf' call
    var iterator_3 = l.pg_1.f();
    if (!iterator_3.g())
      throw NoSuchElementException_init_$Create$();
    var minValue = iterator_3.h().n10_1;
    while (iterator_3.g()) {
      var v_3 = iterator_3.h().n10_1;
      if (compareTo_0(minValue, v_3) > 0) {
        minValue = v_3;
      }
    }
    tmp_4.io_1 = minValue / 100.0 - 0.9;
    var tmp_5 = $this;
    // Inline function 'kotlin.collections.maxOf' call
    var iterator_4 = l.pg_1.f();
    if (!iterator_4.g())
      throw NoSuchElementException_init_$Create$();
    var it_7 = iterator_4.h();
    var maxValue_3 = it_7.o10_1 + (it_7.l10_1 ? it_7.p10_1 : it_7.q10_1) | 0;
    while (iterator_4.g()) {
      var it_8 = iterator_4.h();
      var v_4 = it_8.o10_1 + (it_8.l10_1 ? it_8.p10_1 : it_8.q10_1) | 0;
      if (compareTo_0(maxValue_3, v_4) < 0) {
        maxValue_3 = v_4;
      }
    }
    tmp_5.jo_1 = maxValue_3 / 100.0;
  }
  function place($this, x, y, d, sx, sy) {
    sx = sx === VOID ? 0.0 : sx;
    sy = sy === VOID ? 0.0 : sy;
    // Inline function 'kotlin.math.cos' call
    var x_0 = $this.so_1;
    var flat = Math.cos(x_0) * d;
    var tmp = x + sx;
    // Inline function 'kotlin.math.sin' call
    var x_1 = $this.to_1;
    var tmp$ret$1 = Math.sin(x_1);
    $this.zn_1[0] = tmp + tmp$ret$1 * flat;
    var tmp_0 = y + sy;
    // Inline function 'kotlin.math.sin' call
    var x_2 = $this.so_1;
    var tmp$ret$2 = Math.sin(x_2);
    $this.zn_1[1] = tmp_0 + tmp$ret$2 * d;
    // Inline function 'kotlin.math.cos' call
    var x_3 = $this.to_1;
    var tmp$ret$3 = Math.cos(x_3);
    $this.zn_1[2] = tmp$ret$3 * flat;
    M4_instance.a10($this.tn_1, $this.zn_1[0], $this.zn_1[1], $this.zn_1[2], x + sx, y + sy, 0.0, 0.0, 1.0, 0.0);
    M4_instance.b10($this.un_1, $this.uo_1, $this.xl_1 / $this.yl_1, $this.im_1 >= 0 ? d * 0.3 : 2.0, $this.im_1 >= 0 ? d * 3.0 : d + 190.0);
    $this.un_1[8] = -$this.vo_1;
    M4_instance.zz($this.vn_1, $this.un_1, $this.tn_1);
  }
  function toScreen($this, x, y, z) {
    var inductionVariable = 0;
    if (inductionVariable <= 3)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        $this.xo_1[i] = $this.vn_1[i] * x + $this.vn_1[4 + i | 0] * y + $this.vn_1[8 + i | 0] * z + $this.vn_1[12 + i | 0];
      }
       while (inductionVariable <= 3);
    $this.xo_1[0] = ($this.xo_1[0] / $this.xo_1[3] * 0.5 + 0.5) * $this.xl_1;
    $this.xo_1[1] = (0.5 - $this.xo_1[1] / $this.xo_1[3] * 0.5) * $this.yl_1;
  }
  function aim_0($this) {
    if ($this.ro_1 || $this.ol_1 == null || $this.xl_1 <= 1 || $this.vl_1 - $this.tl_1 < 9 || $this.wl_1 - $this.ul_1 < 9)
      return Unit_instance;
    var st = $this.to_1;
    var was = $this.vo_1;
    $this.wo_1 = ($this.tl_1 + $this.vl_1) / $this.xl_1 - 1;
    $this.vo_1 = $this.wo_1;
    $this.to_1 = 0.0;
    var y = 0.0;
    var d = 34.0;
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < 60)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        place($this, 0.0, y, d);
        var x0 = {_v: 1.0E9};
        var x1 = {_v: -1.0E9};
        var y0 = {_v: 1.0E9};
        var y1 = {_v: -1.0E9};
        // Inline function 'kotlin.intArrayOf' call
        var indexedObject = new Int32Array([-1, 1]);
        var inductionVariable_0 = 0;
        var last = indexedObject.length;
        while (inductionVariable_0 < last) {
          var s = indexedObject[inductionVariable_0];
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          aim$see($this, x0, x1, y0, y1, s * $this.go_1, $this.ho_1, 0.0);
          aim$see($this, x0, x1, y0, y1, s * $this.go_1, $this.io_1, 0.0);
          aim$see($this, x0, x1, y0, y1, s * 1.3, 0.37 - 0.1, 10.1 + 1.1);
        }
        var tmp0 = (x1._v - x0._v) / ($this.vl_1 - $this.tl_1);
        // Inline function 'kotlin.math.max' call
        var b = (y1._v - y0._v) / ($this.wl_1 - $this.ul_1);
        var k = Math.max(tmp0, b);
        var tmp0_0 = $this.xl_1 > $this.yl_1 ? 21.0 : 15.0;
        // Inline function 'kotlin.math.max' call
        var b_0 = d * (1 + (k - 1) * 0.8);
        d = Math.max(tmp0_0, b_0);
        var tmp = 2 * d;
        // Inline function 'kotlin.math.tan' call
        var x = $this.uo_1 * 0.017453292 / 2;
        var unit = tmp * Math.tan(x) / $this.yl_1;
        var tmp_0 = y;
        var tmp_1 = (y0._v + y1._v) / 2 - ($this.ul_1 + $this.wl_1) / 2;
        // Inline function 'kotlin.math.max' call
        var b_1 = $this.wl_1 - $this.ul_1 - y1._v + y0._v;
        var tmp_2 = (tmp_1 - Math.max(0.0, b_1) * 0.22) * unit;
        // Inline function 'kotlin.math.cos' call
        var x_0 = $this.so_1;
        y = tmp_0 - tmp_2 / Math.cos(x_0) * 0.5;
      }
       while (inductionVariable < 60);
    $this.mo_1 = 0.0;
    $this.ko_1 = y;
    $this.lo_1 = d;
    $this.to_1 = st;
    $this.vo_1 = $this.qo_1 ? $this.wo_1 : was;
    if ($this.qo_1) {
      $this.oo_1 = 0.0;
      $this.no_1 = y;
      $this.po_1 = d;
    }
  }
  function ray($this, px, py, o) {
    // Inline function 'kotlin.math.tan' call
    var x = $this.uo_1 * 0.017453292 / 2;
    var t = Math.tan(x);
    var a = (px / $this.xl_1 * 2 - 1 - $this.vo_1) * t * $this.xl_1 / $this.yl_1;
    var b = (1 - py / $this.yl_1 * 2) * t;
    o[0] = $this.tn_1[0] * a + $this.tn_1[1] * b - $this.tn_1[2];
    o[1] = $this.tn_1[4] * a + $this.tn_1[5] * b - $this.tn_1[6];
    o[2] = $this.tn_1[8] * a + $this.tn_1[9] * b - $this.tn_1[10];
  }
  function heed($this, s) {
    if (!(s.ub_1 === $this.eo_1)) {
      $this.eo_1 = s.ub_1;
      $this.do_1 = 1.0;
      $this.fo_1 = 0.0;
      // Inline function 'kotlin.math.cos' call
      var x = $this.co_1;
      var c = Math.cos(x);
      // Inline function 'kotlin.math.sin' call
      var x_0 = $this.bo_1;
      var tmp = Math.sin(x_0) * c * 1.4;
      // Inline function 'kotlin.math.sin' call
      var x_1 = $this.co_1;
      var tmp_0 = 0.98 + Math.sin(x_1) * 1.4;
      // Inline function 'kotlin.math.cos' call
      var x_2 = $this.bo_1;
      var tmp_1 = 10.1 - Math.cos(x_2) * c * 1.4;
      // Inline function 'kotlin.math.sin' call
      var x_3 = $this.bo_1;
      var tmp_2 = Math.sin(x_3) * c;
      // Inline function 'kotlin.math.sin' call
      var x_4 = $this.co_1;
      var tmp_3 = Math.sin(x_4);
      // Inline function 'kotlin.math.cos' call
      var x_5 = $this.bo_1;
      var tmp$ret$6 = Math.cos(x_5);
      $this.rl_1.ky(tmp, tmp_0, tmp_1, tmp_2, tmp_3, -tmp$ret$6 * c);
    }
  }
  function every($this) {
    var tmp0_elvis_lhs = _get_all__e6589c($this);
    return tmp0_elvis_lhs == null ? plus(plus(plus(plus(plus(plus_0(plus(plus(listOf_0([_get_gun__e698wh($this), _get_base__d46q3e($this), _get_pier__dc0o85($this), _get_bomb__d4fje1($this), _get_balls__jl05c3($this), $this.ln_1, $this.mn_1, $this.nn_1, $this.on_1, $this.pn_1]), filterNotNull($this.ym_1)), $this.zm_1.h3()), _get_pals__dbvpjn($this)), $this.hn_1.h3()), $this.in_1.h3()), $this.jn_1), $this.kn_1), $this.km_1.h3()) : tmp0_elvis_lhs;
  }
  function _get_all__e6589c($this) {
    return null;
  }
  function part($this, x) {
    // Inline function 'kotlin.math.floor' call
    return x - Math.floor(x);
  }
  function solid($this, $receiver, x, y, z, scale, a, b, c, d, rgb, glow, p0, p1, p2, p3) {
    p1 = p1 === VOID ? 0.0 : p1;
    p2 = p2 === VOID ? -1.0 : p2;
    p3 = p3 === VOID ? 1.0 : p3;
    return $receiver.iz(x, y, z, scale, a, b, c, d, red(rgb), green(rgb), blue(rgb), glow, p0, p1, p2, p3);
  }
  function fill_1($this, s, dt) {
    var wd = s.nb_1;
    var k = s.ad_1;
    var ca = s.wc_1 + (s.hc_1 - s.wc_1) * k;
    var sa = s.xc_1 + (s.ic_1 - s.xc_1) * k;
    // Inline function 'kotlin.math.max' call
    var b = (1 + ca) / 2;
    // Inline function 'kotlin.math.sqrt' call
    var x = Math.max(0.0, b);
    var hc = Math.sqrt(x);
    var hs = hc > 0.001 ? -sa / (2 * hc) : 1.0;
    var iterator = s.lb_1.pg_1.f();
    var index = 0;
    while (iterator.g()) {
      var i = index;
      index = index + 1 | 0;
      var t = iterator.h();
      var px = t.m10_1 / 100.0;
      var pz = t.o10_1 / 100.0;
      var x_0 = px * ca - pz * sa;
      var z = px * sa + pz * ca;
      var y = t.n10_1 / 100.0;
      solid($this, $this.jn_1.n(i), x_0, y - 0.22, z, 1.0, 0.0, hs, 0.0, hc, _get_look__d9xj0s($this).ov_1, 0.0, 20.0);
      solid($this, $this.kn_1.n(i), x_0, y, z, 1.0, 0.0, hs, 0.0, hc, _get_look__d9xj0s($this).pv_1, 0.0, 21.0);
    }
    var inductionVariable = s.pb_1;
    var last = wd.sd_1;
    if (inductionVariable < last)
      $l$loop_2: do {
        var i_0 = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (!wd.td_1[i_0])
          continue $l$loop_2;
        var x0 = s.sc_1[i_0] + (wd.yd_1[i_0] - s.sc_1[i_0]) * k;
        var y_0 = s.tc_1[i_0] + (wd.zd_1[i_0] - s.tc_1[i_0]) * k;
        var z0 = s.uc_1[i_0] + (wd.ae_1[i_0] - s.uc_1[i_0]) * k;
        var x_1 = x0 * ca - z0 * sa;
        var z_0 = x0 * sa + z0 * ca;
        var qx = lerp($this, s.vc_1[imul(i_0, 4)], wd.be_1[i_0], k);
        var qy = lerp($this, s.vc_1[imul(i_0, 4) + 1 | 0], wd.ce_1[i_0], k);
        var qz = lerp($this, s.vc_1[imul(i_0, 4) + 2 | 0], wd.de_1[i_0], k);
        var qw = lerp($this, s.vc_1[imul(i_0, 4) + 3 | 0], wd.ee_1[i_0], k);
        // Inline function 'kotlin.math.sqrt' call
        var x_2 = qx * qx + qy * qy + qz * qz + qw * qw;
        var l = 1 / Math.sqrt(x_2);
        qx = qx * l;
        qy = qy * l;
        qz = qz * l;
        qw = qw * l;
        var ax = hc * qx + hs * qz;
        var ay = hc * qy + hs * qw;
        var az = hc * qz - hs * qx;
        var aw = hc * qw - hs * qy;
        if (i_0 >= s.qb_1) {
          ball($this, s.lc_1[i_0], s.mc_1[i_0], x_1, y_0, z_0, wd.vd_1[i_0], ax, ay, az, aw);
          continue $l$loop_2;
        }
        var p = s.qd(i_0);
        var rgb = p.hd_1 >= 0 ? get_PAINT()[p.hd_1 % get_PAINT().length | 0] : get_PAINT()[8];
        if (p.gd_1.equals(Mat_FRIEND_getInstance())) {
          var scared = !s.nb_1.qe_1[i_0] && s.rb_1[i_0] === 0;
          var away = y_0 < -1.0;
          var fear = scared || away ? 1.0 : 0.0;
          var won = s.ed() && s.rb_1[i_0] === 0;
          var tmp = _get_pals__dbvpjn($this);
          // Inline function 'kotlin.mod' call
          var r = p.hd_1 % 8 | 0;
          var tmp_0 = tmp[r + (8 & ((r ^ 8) & (r | (-r | 0))) >> 31) | 0];
          var tmp_1 = -az;
          var tmp_2 = -ay;
          var tmp_3 = red(rgb);
          var tmp_4 = green(rgb);
          var tmp_5 = blue(rgb);
          var tmp_6;
          if (s.bc_1 > 0) {
            // Inline function 'kotlin.math.sin' call
            var x_3 = $this.zl_1 * 6.0;
            tmp_6 = 0.35 + 0.2 * Math.sin(x_3);
          } else {
            tmp_6 = 0.0;
          }
          tmp_0.iz(x_1, y_0, z_0, 0.74, tmp_1, aw, ax, tmp_2, tmp_3, tmp_4, tmp_5, tmp_6, $this.zl_1 * (fear > 0.0 || won ? 14.0 : 3.0) + i_0, 0.0, 0.0, won ? 1.0 : fear * 0.8);
          if (s.bc_1 > 0) {
            // Inline function 'kotlin.math.sin' call
            var x_4 = $this.zl_1 * 5.0;
            var tmp$ret$5 = Math.sin(x_4);
            $this.on_1.ty(x_1, y_0, z_0, 0.74, 0.55, 0.9, 1.0, 0.5 + 0.12 * tmp$ret$5, 0.0, 4.4);
          }
          if (s.rb_1[i_0] === 0) {
            $this.mn_1.ty(x_1, y_0 - 0.42, z_0, 0.0, 0.22, 0.22, 0.4);
          }
          continue $l$loop_2;
        }
        var tmp0_elvis_lhs = (p.gd_1.equals(Mat_GLASS_getInstance()) || p.gd_1.equals(Mat_ICE_getInstance()) ? $this.in_1 : $this.hn_1).o1(key($this, p.id_1, p.jd_1, p.kd_1, p.ld_1));
        var tmp_7;
        if (tmp0_elvis_lhs == null) {
          continue $l$loop_2;
        } else {
          tmp_7 = tmp0_elvis_lhs;
        }
        var m = tmp_7;
        solid($this, m, x_1, y_0, z_0, 1.0, ax, ay, az, aw, rgb, 0.0, p.gd_1.r1_1, part($this, i_0 * 0.618) * 10.0, $this.bm_1 && p.gd_1.equals(Mat_CUBE_getInstance()) ? p.hd_1 : -1.0);
      }
       while (inductionVariable < last);
    var indexedObject = s.kc_1;
    var inductionVariable_0 = 0;
    var last_0 = indexedObject.length;
    while (inductionVariable_0 < last_0) {
      var b_0 = indexedObject[inductionVariable_0];
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      if (b_0.t10_1) {
        var t_0 = (k - 1) * 0.016666668;
        // Inline function 'kotlin.math.max' call
        var b_1 = 1 - b_0.d11_1 / 7.0;
        var fade = Math.max(0.0, b_1);
        var y_1 = b_0.v10_1 + b_0.y10_1 * t_0;
        ball($this, b_0.a11_1, b_0.b11_1, b_0.u10_1 + b_0.x10_1 * t_0, y_1 - fade * 0.1, b_0.w10_1 + b_0.z10_1 * t_0, b_0.c11_1 * (1 - 0.3 * fade), $this.zl_1 * 3 % 1.0, 0.2, 0.1, 0.9);
        if (dt > 0) {
          $this.rl_1.ly(b_0.u10_1, b_0.v10_1, b_0.w10_1, b_0.c11_1 * 0.5);
        }
      }
    }
    cannon($this, s, dt);
    shore($this);
    air($this);
    $this.rl_1.ny($this.nn_1);
    if ($this.dm_1) {
      dots($this, s);
    }
    if ($this.fm_1) {
      hand_0($this, $this.gm_1[0], $this.gm_1[1], $this.gm_1[2]);
    }
  }
  function lerp($this, a, b, k) {
    return a + (b - a) * k;
  }
  function ball($this, kind, color, x, y, z, r, qx, qy, qz, qw) {
    if (kind.equals(Shot_BOMB_getInstance())) {
      _get_bomb__d4fje1($this).ty(x, y, z, $this.zl_1 * 4.0, r / 0.36, $this.zl_1 * 5.0);
    } else {
      solid($this, _get_balls__jl05c3($this), x, y, z, r, qx, qy, qz, qw, color >= 0 ? get_PAINT()[color % get_PAINT().length | 0] : 4871288, 0.0, kind.equals(Shot_RAINBOW_getInstance()) ? 31.0 : 30.0);
    }
  }
  function cannon($this, s, dt) {
    if ($this.dm_1) {
      $this.np($this.em_1[0], $this.em_1[1], $this.em_1[2]);
    }
    var tmp = $this;
    var tmp_0 = $this.do_1;
    // Inline function 'kotlin.math.exp' call
    var x = -dt * 9.0;
    tmp.do_1 = tmp_0 * Math.exp(x);
    var tmp_1 = $this;
    // Inline function 'kotlin.math.min' call
    var b = $this.fo_1 + dt * 4.5;
    tmp_1.fo_1 = Math.min(1.0, b);
    var back = $this.do_1 * 0.42;
    var rise = $this.do_1 * 0.1;
    var tmp_2;
    if (s.yb_1.equals(Shot_RAINBOW_getInstance())) {
      var tmp_3 = Companion_getInstance_15();
      // Inline function 'kotlin.math.sin' call
      var x_0 = $this.zl_1 * 5.0;
      var tmp$ret$2 = Math.sin(x_0);
      tmp_2 = tmp_3.vv(16734810, 4885759, 0.5 + 0.5 * tmp$ret$2);
    } else if (s.zb_1 >= 0) {
      tmp_2 = get_PAINT()[s.zb_1];
    } else if (!s.yb_1.equals(Shot_PLAIN_getInstance())) {
      tmp_2 = 16763176;
    } else {
      tmp_2 = 16007247;
    }
    var band = tmp_2;
    // Inline function 'kotlin.math.sin' call
    var x_1 = $this.bo_1;
    var bx = -Math.sin(x_1) * back;
    // Inline function 'kotlin.math.cos' call
    var x_2 = $this.bo_1;
    var bz = Math.cos(x_2) * back;
    var wood = $this.pl_1.qi_1;
    var cheek = $this.pl_1.pi_1;
    _get_pier__dc0o85($this).ty(0.0, 0.37, 10.4, 0.0, VOID, VOID, VOID, VOID, red(wood), green(wood), blue(wood));
    _get_base__d46q3e($this).ty(bx, 0.98, 10.1 + bz, $this.bo_1, 0.62, VOID, VOID, -$this.do_1 * 0.05, red(cheek), green(cheek), blue(cheek));
    var tmp0_safe_receiver = $this.an_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      var c = $this.pl_1.si_1;
      tmp0_safe_receiver.ty(bx, 0.98, 10.1 + bz, $this.bo_1, 0.62, $this.co_1 + rise, VOID, VOID, red(c), green(c), blue(c));
    }
    _get_gun__e698wh($this).ty(bx, 0.98, 10.1 + bz, $this.bo_1, 0.62, $this.co_1 + rise, VOID, 0.0, red(band), green(band), blue(band), s.zb_1 >= 0 ? 0.15 : 0.0);
    $this.mn_1.ty(bx, 0.37 - 0.01, 10.1 + bz + 0.2, $this.bo_1, 0.8, 0.8, 0.55);
    if (s.tb_1 > 0) {
      // Inline function 'kotlin.math.cos' call
      var x_3 = $this.co_1;
      var c_0 = Math.cos(x_3);
      var o = 0.62 * (1.02 + 0.28 * $this.fo_1);
      var r = (s.yb_1.equals(Shot_GIANT_getInstance()) ? 0.52 : 0.36) * (0.4 + 0.6 * $this.fo_1);
      var tmp_4 = s.yb_1;
      var tmp_5 = s.zb_1;
      // Inline function 'kotlin.math.sin' call
      var x_4 = $this.bo_1;
      var tmp_6 = bx + Math.sin(x_4) * c_0 * o;
      // Inline function 'kotlin.math.sin' call
      var x_5 = $this.co_1 + rise;
      var tmp_7 = 0.98 + Math.sin(x_5) * o;
      var tmp_8 = 10.1 + bz;
      // Inline function 'kotlin.math.cos' call
      var x_6 = $this.bo_1;
      var tmp$ret$10 = Math.cos(x_6);
      ball($this, tmp_4, tmp_5, tmp_6, tmp_7, tmp_8 - tmp$ret$10 * c_0 * o, r, 0.1, 0.3, 0.0, 0.95);
    }
    var n = s.tb_1 - 1 | 0;
    if (s.ac_1 >= 0 && n > 0) {
      ball($this, Shot_PLAIN_getInstance(), s.ac_1, -1.12, 0.37 + 0.3, 9.3, 0.3, 0.0, 0.4, 0.0, 0.9);
      $this.mn_1.ty(-1.12, 0.37 - 0.01, 9.3, 0.0, 0.16, 0.16, 0.5);
      n = n - 1 | 0;
    }
    var inductionVariable = 0;
    // Inline function 'kotlin.math.min' call
    var a = n;
    var last = Math.min(a, 14);
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var side = s.ac_1 < 0 ? i % 2 | 0 : 1;
        var row = s.ac_1 < 0 ? i / 2 | 0 : i;
        var up = row >= 7;
        var x_7 = side === 0 ? -1.12 : 1.12;
        var z = 9.0 + (row % 7 | 0) * 0.42 + (up ? 0.21 : 0.0);
        var y = 0.37 + 0.19 + (up ? 0.33 : 0.0);
        solid($this, _get_balls__jl05c3($this), x_7, y, z, 0.195, 0.0, 0.3, 0.0, 0.95, s.ac_1 >= 0 ? 10135236 : 4871288, 0.0, 30.0);
        if (!up) {
          $this.mn_1.ty(x_7, 0.37 - 0.01, z, 0.0, 0.06, 0.06, 0.5);
        }
      }
       while (inductionVariable < last);
  }
  function dots($this, s) {
    if (!s.e11($this.em_1[0], $this.em_1[1], $this.em_1[2], $this.fp_1))
      return Unit_instance;
    var g = s.nb_1.mf_1;
    // Inline function 'kotlin.math.sqrt' call
    var x = $this.em_1[0] * $this.em_1[0] + ($this.em_1[2] - 9.4) * ($this.em_1[2] - 9.4);
    var tmp = Math.sqrt(x);
    // Inline function 'kotlin.math.sqrt' call
    var x_0 = $this.fp_1[0] * $this.fp_1[0] + $this.fp_1[2] * $this.fp_1[2];
    var far = tmp / Math.sqrt(x_0);
    var n = 11;
    var run = part($this, $this.zl_1 * 1.6);
    var inductionVariable = 1;
    if (inductionVariable <= n)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var t = far * ((i - 1 | 0) + run) / n;
        // Inline function 'kotlin.math.min' call
        var b = i * 0.3;
        var tmp_0 = Math.min(1.0, b);
        // Inline function 'kotlin.math.min' call
        var b_0 = ((n + 1 | 0) - i | 0) * 0.5;
        var a = tmp_0 * Math.min(1.0, b_0);
        $this.on_1.ty($this.fp_1[0] * t, 1.1 + $this.fp_1[1] * t - g * t * t / 2, 9.4 + $this.fp_1[2] * t, 0.085 + 0.05 * (1 - i / n), 1.0, 1.0, 1.0, 0.95 * a, 0.0, 8.0);
      }
       while (!(i === n));
    // Inline function 'kotlin.math.sin' call
    var x_1 = $this.zl_1 * 9.0;
    var p = 1 + 0.1 * Math.sin(x_1);
    $this.on_1.ty($this.em_1[0], $this.em_1[1], $this.em_1[2], 0.42 * p, 1.0, 1.0, 1.0, 0.95, 0.0, 4.4);
    $this.on_1.ty($this.em_1[0], $this.em_1[1], $this.em_1[2], 0.2, 1.0, 0.32, 0.3, 0.95, 0.0, 8.0);
  }
  function hand_0($this, x, y, z) {
    // Inline function 'kotlin.math.sin' call
    var x_0 = $this.zl_1 * 3.6;
    // Inline function 'kotlin.math.abs' call
    var x_1 = Math.sin(x_0);
    var b = Math.abs(x_1);
    $this.on_1.ty(x, y, z, 0.34 + 0.3 * b, 1.0, 1.0, 1.0, 0.8 * (1 - b * 0.8), 0.0, 4.4);
    Glyphs_instance.jz($this.pn_1, 17, x, y, z, 0.74, VOID, VOID, 0.31 + b * 0.16, -0.59 - b * 0.24);
  }
  function shore($this) {
    var _iterator__ex2g4s = $this.ql_1.su_1.f();
    $l$loop: while (_iterator__ex2g4s.g()) {
      var q = _iterator__ex2g4s.h();
      var c = q.pw_1;
      var y = q.lw_1;
      var roll = 0.0;
      var x = q.kw_1;
      var z = q.mw_1;
      var yaw = q.nw_1;
      var squash = q.qw_1;
      if (q.rw_1 > 0) {
        var tmp = y;
        // Inline function 'kotlin.math.sin' call
        var x_0 = $this.zl_1 * 1.3 + q.kw_1;
        y = tmp + 0.1 * Math.sin(x_0) * q.rw_1;
        // Inline function 'kotlin.math.sin' call
        var x_1 = $this.zl_1 * 1.1 + q.mw_1;
        roll = 0.07 * Math.sin(x_1) * q.rw_1;
        var tmp_0 = yaw;
        // Inline function 'kotlin.math.sin' call
        var x_2 = $this.zl_1 * 0.4 + q.kw_1;
        yaw = tmp_0 + 0.12 * Math.sin(x_2);
      } else if (q.rw_1 < 0) {
        var a = $this.zl_1 * 0.32 + q.nw_1 * 3;
        var tmp_1 = x;
        // Inline function 'kotlin.math.cos' call
        x = tmp_1 + Math.cos(a) * 5.5;
        var tmp_2 = z;
        // Inline function 'kotlin.math.sin' call
        z = tmp_2 + Math.sin(a) * 4.0;
        var tmp_3 = y;
        // Inline function 'kotlin.math.sin' call
        var x_3 = $this.zl_1 * 0.8 + q.kw_1;
        y = tmp_3 + Math.sin(x_3) * 0.5;
        yaw = a;
        var tmp_4 = -0.3;
        // Inline function 'kotlin.math.sin' call
        var x_4 = $this.zl_1 * 7.0 + q.kw_1;
        roll = tmp_4 + 0.12 * Math.sin(x_4);
      }
      var tmp0_elvis_lhs = $this.ym_1[q.jw_1];
      var tmp_5;
      if (tmp0_elvis_lhs == null) {
        continue $l$loop;
      } else {
        tmp_5 = tmp0_elvis_lhs;
      }
      var m = tmp_5;
      if (q.jw_1 < 2) {
        m.ty(x, y, z, q.nw_1, q.ow_1 * 1.0, VOID, VOID, q.qw_1 - 1.0, red(c), green(c), blue(c), 0.0);
      } else {
        squash = 0.0;
        m.ty(x, y, z, yaw, q.ow_1, 0.0, roll, squash, red(c), green(c), blue(c));
      }
    }
    var inductionVariable = 0;
    if (inductionVariable < 7)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var u = part($this, i * 0.618 + $this.zl_1 * 0.0021 * (1 + (i % 3 | 0) | 0));
        var y_0 = 15.0 + 11.0 * part($this, i * 0.37);
        var z_0 = -88.0;
        var x_5 = (u - 0.5) * 130.0;
        var c_0 = _get_look__d9xj0s($this).kv_1;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 <= 3)
          do {
            var j = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var tmp_6 = x_5 + (j - 1.5) * 3.4;
            var tmp_7 = y_0 + (j === 1 ? 1.2 : j === 2 ? 0.7 : 0.0);
            var tmp_8 = z_0 + j * 0.2;
            // Inline function 'kotlin.math.sin' call
            var x_6 = j * 1.9 + i + 1.0;
            var tmp$ret$7 = Math.sin(x_6);
            $this.nn_1.ty(tmp_6, tmp_7, tmp_8, 2.7 + 1.1 * tmp$ret$7, red(c_0), green(c_0), blue(c_0), 0.82, 0.0, 9.0, 0.0, i + j * 2.0);
          }
           while (inductionVariable_0 <= 3);
      }
       while (inductionVariable < 7);
  }
  function air($this) {
    var _iterator__ex2g4s = $this.ql_1.uu_1.f();
    while (_iterator__ex2g4s.g()) {
      var q = _iterator__ex2g4s.h();
      $this.nn_1.ty(q.sw_1, q.tw_1, q.uw_1, q.vw_1, red(q.ww_1), green(q.ww_1), blue(q.ww_1), q.yw_1, 0.0, q.xw_1);
    }
    if (!($this.pl_1.uh_1 === 1.0) && !($this.pl_1.uh_1 === 0.0)) {
      ray($this, $this.xl_1 * 0.845, $this.yl_1 * ($this.yl_1 > $this.xl_1 ? 0.15 : 0.16), $this.gp_1);
      var d = (-89.0 - $this.zn_1[2]) / $this.gp_1[2];
      var tmp = 2 * d;
      // Inline function 'kotlin.math.tan' call
      var x = $this.uo_1 * 0.017453292 / 2;
      var tmp_0 = tmp * Math.tan(x);
      var tmp0 = $this.yl_1 * 0.1;
      // Inline function 'kotlin.comparisons.minOf' call
      var b = $this.xl_1 * 0.16;
      var tmp_1 = tmp_0 * Math.min(tmp0, b) / $this.yl_1;
      // Inline function 'kotlin.math.abs' call
      var x_0 = $this.pl_1.uh_1;
      var k = tmp_1 * Math.abs(x_0);
      var c = $this.pl_1.vh_1;
      $this.nn_1.ty($this.zn_1[0] + $this.gp_1[0] * d, $this.zn_1[1] + $this.gp_1[1] * d, -89.0, k * 1.3, red(c), green(c), blue(c), 1.0, 0.0, 11.0, 0.0, $this.pl_1.uh_1 < 0 ? 1.0 : 0.0);
    }
    // Inline function 'kotlin.text.isNotEmpty' call
    var this_0 = $this.pl_1.qh_1;
    if (charSequenceLength(this_0) > 0) {
      var _iterator__ex2g4s_0 = $this.pl_1.ci_1.f();
      while (_iterator__ex2g4s_0.g()) {
        var a = _iterator__ex2g4s_0.h();
        drift($this, a);
      }
      return Unit_instance;
    }
    switch ($this.pl_1.sh_1) {
      case 3:
        var inductionVariable = 0;
        if (inductionVariable < 70)
          do {
            var i = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            var a_0 = part($this, i * 0.618034);
            var b_0 = part($this, i * 0.754878);
            var c_0 = part($this, i * 0.56984);
            var t = part($this, b_0 + $this.zl_1 * (0.1 + 0.06 * a_0));
            var tmp_2 = -7.0 + a_0 * 14.0;
            // Inline function 'kotlin.math.sin' call
            var x_1 = $this.zl_1 * 0.9 + i;
            var tmp_3 = tmp_2 + 0.5 * Math.sin(x_1);
            var tmp_4 = 9.0 - 14.0 * t;
            var tmp_5 = -7.0 + c_0 * 14.0;
            var tmp_6 = 0.05 + 0.05 * b_0;
            // Inline function 'kotlin.math.min' call
            var b_1 = 8 * t;
            var tmp_7 = 0.9 * Math.min(1.0, b_1);
            // Inline function 'kotlin.math.min' call
            var b_2 = 8 * (1 - t);
            var tmp$ret$6 = Math.min(1.0, b_2);
            $this.nn_1.ty(tmp_3, tmp_4, tmp_5, tmp_6, 1.0, 1.0, 1.0, tmp_7 * tmp$ret$6, 0.0, 5.0);
          }
           while (inductionVariable < 70);
        break;
      case 4:
        var inductionVariable_0 = 0;
        if (inductionVariable_0 < 22)
          do {
            var i_0 = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var a_1 = part($this, i_0 * 0.618034);
            var c_1 = part($this, i_0 * 0.56984);
            // Inline function 'kotlin.math.sin' call
            var x_2 = $this.zl_1 * 1.6 + i_0 * 2.4;
            var g = 0.5 + 0.5 * Math.sin(x_2);
            var tmp_8 = -8.0 + a_1 * 16.0;
            // Inline function 'kotlin.math.sin' call
            var x_3 = $this.zl_1 * 0.5 + i_0 * 1.7;
            var tmp_9 = tmp_8 + 0.8 * Math.sin(x_3);
            var tmp_10 = -3.6 + 5.0 * c_1;
            // Inline function 'kotlin.math.sin' call
            var x_4 = $this.zl_1 * 0.7 + i_0;
            var tmp$ret$9 = Math.sin(x_4);
            $this.nn_1.ty(tmp_9, tmp_10 + 0.5 * tmp$ret$9, -8.0 + c_1 * 9.0, 0.16, 0.92, 1.0, 0.5, 0.8 * g * g, 0.0, 5.0);
          }
           while (inductionVariable_0 < 22);
        break;
      case 2:
        var inductionVariable_1 = 0;
        if (inductionVariable_1 < 9)
          do {
            var i_1 = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            var a_2 = part($this, i_1 * 0.618034);
            var b_3 = part($this, i_1 * 0.754878);
            var t_0 = part($this, b_3 + $this.zl_1 * (0.06 + 0.02 * a_2));
            var q_0 = (i_1 % 2 | 0) === 0 ? 16766814 : 16751300;
            var tmp_11 = -7.0 + 14.0 * part($this, a_2 + $this.zl_1 * 0.016);
            // Inline function 'kotlin.math.sin' call
            var x_5 = $this.zl_1 * 0.9 + i_1 * 2.0;
            var tmp_12 = tmp_11 + 0.7 * Math.sin(x_5);
            var tmp_13 = 8.0 - 13.0 * t_0;
            var tmp_14 = -4.0 + 7.0 * b_3;
            var tmp_15 = 0.11 + 0.03 * a_2;
            var tmp_16 = red(q_0);
            var tmp_17 = green(q_0);
            var tmp_18 = blue(q_0);
            // Inline function 'kotlin.math.min' call
            var b_4 = 10 * t_0;
            var tmp_19 = 0.9 * Math.min(1.0, b_4);
            // Inline function 'kotlin.math.min' call
            var b_5 = 6 * (1 - t_0);
            var tmp$ret$12 = Math.min(1.0, b_5);
            $this.nn_1.ty(tmp_12, tmp_13, tmp_14, tmp_15, tmp_16, tmp_17, tmp_18, tmp_19 * tmp$ret$12, $this.zl_1 * (0.6 + b_3) + i_1, 7.0, 0.0, $this.zl_1 * (1.4 + a_2) + i_1);
          }
           while (inductionVariable_1 < 9);
        break;
      default:
        var inductionVariable_2 = 0;
        if (inductionVariable_2 < 12)
          do {
            var i_2 = inductionVariable_2;
            inductionVariable_2 = inductionVariable_2 + 1 | 0;
            var n = $this.zl_1 * 0.5 + i_2 * 0.37;
            // Inline function 'kotlin.math.floor' call
            var c_2 = Math.floor(n);
            var t_1 = n - c_2;
            var a_3 = part($this, c_2 * 0.618034 + i_2 * 0.754878);
            var b_6 = part($this, c_2 * 0.56984 + i_2 * 0.618034);
            var tmp_20 = -10.0 + a_3 * 20.0;
            var tmp_21 = -5.0 + 0.08;
            var tmp_22 = -22.0 + b_6 * 24.0;
            // Inline function 'kotlin.math.sin' call
            var x_6 = t_1 * 3.141592653589793;
            var tmp$ret$14 = Math.sin(x_6);
            $this.nn_1.ty(tmp_20, tmp_21, tmp_22, 0.34 * tmp$ret$14, 1.0, 1.0, 1.0, 0.85, 0.0, 3.0);
          }
           while (inductionVariable_2 < 12);
        break;
    }
  }
  function mote($this, x, y, z, s, c, a, rot, kind, age, tilt) {
    age = age === VOID ? 0.0 : age;
    tilt = tilt === VOID ? 0.0 : tilt;
    var tmp = red(c);
    var tmp_0 = green(c);
    var tmp_1 = blue(c);
    var tmp_2;
    var tmp_3;
    // Inline function 'kotlin.math.abs' call
    if (Math.abs(x) < 3.2) {
      tmp_3 = z > -4.0;
    } else {
      tmp_3 = false;
    }
    if (tmp_3) {
      tmp_2 = a * 0.45;
    } else {
      tmp_2 = a;
    }
    return $this.nn_1.ty(x, y, z, s, tmp, tmp_0, tmp_1, tmp_2, rot, kind, age, tilt);
  }
  function drift($this, q) {
    var c = q.i11_1;
    var m = c.length;
    var u = q.h11_1;
    switch (q.f11_1.r1_1) {
      case 0:
        var inductionVariable = 0;
        var last = q.g11_1;
        if (inductionVariable < last)
          do {
            var i = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            var a = part($this, i * 0.618034);
            var b = part($this, i * 0.754878);
            var d = part($this, i * 0.56984);
            var t = part($this, b + $this.zl_1 * (0.1 + 0.06 * a) * q.j11_1);
            var tmp = -7.0 + a * 14.0;
            // Inline function 'kotlin.math.sin' call
            var x = $this.zl_1 * 0.9 + i;
            var tmp_0 = tmp + 0.5 * Math.sin(x);
            var tmp_1 = 9.0 - 14.0 * t;
            var tmp_2 = -7.0 + d * 14.0;
            var tmp_3 = u * (1 + b);
            // Inline function 'kotlin.math.min' call
            var b_0 = 8 * t;
            var tmp_4 = 0.9 * Math.min(1.0, b_0);
            // Inline function 'kotlin.math.min' call
            var b_1 = 8 * (1 - t);
            var tmp$ret$2 = Math.min(1.0, b_1);
            $this.nn_1.ty(tmp_0, tmp_1, tmp_2, tmp_3, 1.0, 1.0, 1.0, tmp_4 * tmp$ret$2, 0.0, 5.0);
          }
           while (inductionVariable < last);
        break;
      case 1:
        var inductionVariable_0 = 0;
        var last_0 = q.g11_1;
        if (inductionVariable_0 < last_0)
          do {
            var i_0 = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var a_0 = part($this, i_0 * 0.618034);
            var d_0 = part($this, i_0 * 0.56984);
            // Inline function 'kotlin.math.sin' call
            var x_0 = $this.zl_1 * 1.6 + i_0 * 2.4;
            var g = 0.5 + 0.5 * Math.sin(x_0);
            var tmp_5 = -8.0 + a_0 * 16.0;
            // Inline function 'kotlin.math.sin' call
            var x_1 = $this.zl_1 * 0.5 + i_0 * 1.7;
            var tmp_6 = tmp_5 + 0.8 * Math.sin(x_1);
            var tmp_7 = -3.6 + 5.0 * d_0;
            // Inline function 'kotlin.math.sin' call
            var x_2 = $this.zl_1 * 0.7 + i_0;
            var tmp$ret$5 = Math.sin(x_2);
            mote($this, tmp_6, tmp_7 + 0.5 * tmp$ret$5, -8.0 + d_0 * 9.0, u, c[i_0 % m | 0], 0.85 * g * g, 0.0, 5.0);
          }
           while (inductionVariable_0 < last_0);
        break;
      case 2:
        var inductionVariable_1 = 0;
        var last_1 = q.g11_1;
        if (inductionVariable_1 < last_1)
          do {
            var i_1 = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            var a_1 = part($this, i_1 * 0.618034);
            var b_2 = part($this, i_1 * 0.754878);
            var t_0 = part($this, b_2 + $this.zl_1 * (0.06 + 0.02 * a_1) * q.j11_1);
            var tmp_8 = -8.0 + 16.0 * part($this, a_1 + $this.zl_1 * 0.016);
            // Inline function 'kotlin.math.sin' call
            var x_3 = $this.zl_1 * 0.9 + i_1 * 2.0;
            var tmp_9 = tmp_8 + 0.7 * Math.sin(x_3);
            var tmp_10 = 8.0 - 13.0 * t_0;
            var tmp_11 = -9.0 + 14.0 * part($this, i_1 * 0.56984);
            var tmp_12 = u * (1 + 0.35 * a_1);
            var tmp_13 = c[i_1 % m | 0];
            // Inline function 'kotlin.math.min' call
            var b_3 = 10 * t_0;
            var tmp_14 = 0.95 * Math.min(1.0, b_3);
            // Inline function 'kotlin.math.min' call
            var b_4 = 6 * (1 - t_0);
            var tmp$ret$8 = Math.min(1.0, b_4);
            mote($this, tmp_9, tmp_10, tmp_11, tmp_12, tmp_13, tmp_14 * tmp$ret$8, $this.zl_1 * (0.6 + b_2) + i_1, 7.0, 0.0, $this.zl_1 * (1.4 + a_1) + i_1);
          }
           while (inductionVariable_1 < last_1);
        break;
      case 3:
        var inductionVariable_2 = 0;
        var last_2 = q.g11_1;
        if (inductionVariable_2 < last_2)
          do {
            var i_2 = inductionVariable_2;
            inductionVariable_2 = inductionVariable_2 + 1 | 0;
            var a_2 = part($this, i_2 * 0.618034);
            var b_5 = part($this, i_2 * 0.754878);
            var t_1 = part($this, b_5 + $this.zl_1 * (0.09 + 0.03 * a_2) * q.j11_1);
            var tmp_15 = -8.0 + 16.0 * a_2;
            // Inline function 'kotlin.math.sin' call
            var x_4 = $this.zl_1 * 1.1 + i_2 * 2.0;
            var tmp_16 = tmp_15 + 0.5 * Math.sin(x_4);
            var tmp_17 = 8.0 - 13.0 * t_1;
            var tmp_18 = -9.0 + 13.0 * part($this, i_2 * 0.56984);
            var tmp_19 = u * (1 + 0.4 * b_5);
            var tmp_20 = c[i_2 % m | 0];
            // Inline function 'kotlin.math.min' call
            var b_6 = 10 * t_1;
            var tmp_21 = 0.9 * Math.min(1.0, b_6);
            // Inline function 'kotlin.math.min' call
            var b_7 = 6 * (1 - t_1);
            var tmp$ret$11 = Math.min(1.0, b_7);
            mote($this, tmp_16, tmp_17, tmp_18, tmp_19, tmp_20, tmp_21 * tmp$ret$11, $this.zl_1 * (0.8 + b_5) + i_2, 2.0, 0.0, $this.zl_1 * (2.4 + 2 * a_2) + i_2);
          }
           while (inductionVariable_2 < last_2);
        break;
      case 4:
        var inductionVariable_3 = 0;
        var last_3 = q.g11_1;
        if (inductionVariable_3 < last_3)
          do {
            var i_3 = inductionVariable_3;
            inductionVariable_3 = inductionVariable_3 + 1 | 0;
            var a_3 = part($this, i_3 * 0.618034);
            var t_2 = part($this, part($this, i_3 * 0.754878) + $this.zl_1 * 0.012);
            var z = -20.0 - 26.0 * part($this, i_3 * 0.56984);
            var tmp_22 = ((i_3 % 2 | 0) === 0 ? -1 : 1) * (3.4 + 12.0 * a_3);
            // Inline function 'kotlin.math.sin' call
            var x_5 = $this.zl_1 * 0.3 + i_3;
            var tmp_23 = tmp_22 + 0.6 * Math.sin(x_5);
            var tmp_24 = -3.0 + 13.0 * t_2;
            // Inline function 'kotlin.math.sin' call
            var x_6 = $this.zl_1 * 2.1 + i_3;
            var tmp_25 = u * (1.1 + 0.2 * Math.sin(x_6));
            var tmp_26 = c[i_3 % m | 0];
            // Inline function 'kotlin.math.min' call
            var b_8 = 6 * t_2;
            var tmp_27 = 0.95 * Math.min(1.0, b_8);
            // Inline function 'kotlin.math.min' call
            var b_9 = 5 * (1 - t_2);
            var tmp$ret$15 = Math.min(1.0, b_9);
            mote($this, tmp_23, tmp_24, z, tmp_25, tmp_26, tmp_27 * tmp$ret$15, 0.0, 5.0);
          }
           while (inductionVariable_3 < last_3);
        break;
      case 6:
        var inductionVariable_4 = 0;
        var last_4 = q.g11_1;
        if (inductionVariable_4 < last_4)
          do {
            var i_4 = inductionVariable_4;
            inductionVariable_4 = inductionVariable_4 + 1 | 0;
            var a_4 = part($this, i_4 * 0.618034);
            var b_10 = part($this, i_4 * 0.754878);
            var s = u * (0.8 + 0.4 * b_10);
            var tmp_28 = ((i_4 % 2 | 0) === 0 ? -1 : 1) * (3.0 + 6.5 * a_4);
            // Inline function 'kotlin.math.sin' call
            var x_7 = $this.zl_1 * 0.2 + i_4;
            var tmp_29 = tmp_28 + 0.8 * Math.sin(x_7);
            var tmp_30 = -5.0 + 1.2 + 0.8 * s + 0.7 * b_10;
            // Inline function 'kotlin.math.sin' call
            var x_8 = $this.zl_1 * 0.31 + imul(i_4, 2);
            var tmp$ret$17 = Math.sin(x_8);
            $this.nn_1.ty(tmp_29, tmp_30 + 0.3 * tmp$ret$17, -13.0 + 11.0 * part($this, i_4 * 0.56984), s, red(c[i_4 % m | 0]), green(c[i_4 % m | 0]), blue(c[i_4 % m | 0]), 0.26, $this.zl_1 * 0.1 + i_4, 0.0, 0.0, i_4);
          }
           while (inductionVariable_4 < last_4);
        break;
      case 5:
        var inductionVariable_5 = 0;
        if (inductionVariable_5 <= 1)
          $l$loop_0: do {
            var k = inductionVariable_5;
            inductionVariable_5 = inductionVariable_5 + 1 | 0;
            // Inline function 'kotlin.math.floor' call
            var x_9 = $this.zl_1 / q.j11_1;
            var n = Math.floor(x_9) - k;
            if (n < 0)
              continue $l$loop_0;
            var t_3 = $this.zl_1 - n * q.j11_1;
            var life = 1.7;
            if (t_3 > life)
              continue $l$loop_0;
            var g_0 = part($this, n * 0.618034);
            var h = part($this, n * 0.754878);
            var side = (numberToInt(n) % 2 | 0) === 0 ? -1 : 1;
            // Inline function 'kotlin.mod' call
            var r = numberToInt(n) % m | 0;
            var col = c[r + (m & ((r ^ m) & (r | (-r | 0))) >> 31) | 0];
            ray($this, $this.xl_1 * (0.5 + side * (0.24 + 0.22 * g_0)), $this.yl_1 * (0.09 + 0.13 * h), $this.gp_1);
            var d_1 = (-44.0 - $this.zn_1[2]) / $this.gp_1[2];
            var x_10 = $this.zn_1[0] + $this.gp_1[0] * d_1;
            var y = $this.zn_1[1] + $this.gp_1[1] * d_1;
            // Inline function 'kotlin.math.min' call
            var b_11 = (life - t_3) * 1.6;
            var fade = Math.min(1.0, b_11);
            // Inline function 'kotlin.math.exp' call
            var x_11 = -t_3 * 2.6;
            var far = 3.4 * (1 - Math.exp(x_11));
            if (t_3 < 0.28) {
              $this.nn_1.ty(x_10, y, -44.0, 1.5 + 5.0 * t_3, red(col), green(col), blue(col), 1 - t_3 / 0.28, 0.0, 3.0);
            }
            var inductionVariable_6 = 0;
            var last_5 = q.g11_1;
            if (inductionVariable_6 < last_5)
              do {
                var i_5 = inductionVariable_6;
                inductionVariable_6 = inductionVariable_6 + 1 | 0;
                var a_5 = i_5 * 2.39996;
                var e = 1 - 2 * (i_5 + 0.5) / q.g11_1;
                // Inline function 'kotlin.math.sqrt' call
                var x_12 = 1 - e * e;
                var r_0 = Math.sqrt(x_12);
                var s_0 = (i_5 % 5 | 0) === 0 ? 16777215 : col;
                var inductionVariable_7 = 0;
                if (inductionVariable_7 <= 1)
                  do {
                    var j = inductionVariable_7;
                    inductionVariable_7 = inductionVariable_7 + 1 | 0;
                    var f = far * (1 - 0.14 * j);
                    // Inline function 'kotlin.math.cos' call
                    var tmp_31 = x_10 + Math.cos(a_5) * r_0 * f;
                    var tmp_32 = y + e * f - 0.7 * t_3 * t_3;
                    var tmp_33 = -44.0;
                    // Inline function 'kotlin.math.sin' call
                    var tmp$ret$24 = Math.sin(a_5);
                    $this.nn_1.ty(tmp_31, tmp_32, tmp_33 + tmp$ret$24 * r_0 * f, u * (1 - 0.4 * j) * fade, red(s_0), green(s_0), blue(s_0), fade * (1 - 0.5 * j), 0.0, 5.0);
                  }
                   while (inductionVariable_7 <= 1);
              }
               while (inductionVariable_6 < last_5);
          }
           while (inductionVariable_5 <= 1);
        break;
      case 7:
        var inductionVariable_8 = 0;
        var last_6 = q.g11_1;
        if (inductionVariable_8 < last_6)
          $l$loop_1: do {
            var i_6 = inductionVariable_8;
            inductionVariable_8 = inductionVariable_8 + 1 | 0;
            var tmp1_elvis_lhs = getOrNull_0($this.ql_1.vu_1, i_6 % 2 | 0);
            var tmp_34;
            if (tmp1_elvis_lhs == null) {
              continue $l$loop_1;
            } else {
              tmp_34 = tmp1_elvis_lhs;
            }
            var b_12 = tmp_34;
            var x_13 = b_12.ew_1 + (b_12.ew_1 > 2.5 ? -1 : 1) * (i_6 < 2 ? 0.82 : 0.3) * b_12.gw_1;
            var z_0 = b_12.fw_1 + 0.5 * b_12.gw_1;
            var inductionVariable_9 = 0;
            if (inductionVariable_9 < 9)
              do {
                var k_0 = inductionVariable_9;
                inductionVariable_9 = inductionVariable_9 + 1 | 0;
                var t_4 = part($this, $this.zl_1 / q.j11_1 + k_0 * 0.111 + i_6 * 0.31) * 0.8;
                var a_6 = k_0 * 2.4 + i_6;
                // Inline function 'kotlin.math.cos' call
                var tmp_35 = x_13 + Math.cos(a_6) * 0.7 * t_4;
                var tmp_36 = -5.0 + 0.3 + 6.0 * t_4 - 7.6 * t_4 * t_4;
                // Inline function 'kotlin.math.sin' call
                var tmp$ret$26 = Math.sin(a_6);
                $this.nn_1.ty(tmp_35, tmp_36, z_0 + tmp$ret$26 * 0.7 * t_4, u, red(c[0]), green(c[0]), blue(c[0]), 0.9, 0.0, 8.0);
              }
               while (inductionVariable_9 < 9);
          }
           while (inductionVariable_8 < last_6);
        break;
      case 8:
        var inductionVariable_10 = 0;
        var last_7 = q.g11_1;
        if (inductionVariable_10 < last_7)
          $l$loop_3: do {
            var i_7 = inductionVariable_10;
            inductionVariable_10 = inductionVariable_10 + 1 | 0;
            var tmp2_elvis_lhs = getOrNull_0($this.ql_1.vu_1, i_7 % 2 | 0);
            var tmp_37;
            if (tmp2_elvis_lhs == null) {
              continue $l$loop_3;
            } else {
              tmp_37 = tmp2_elvis_lhs;
            }
            var b_13 = tmp_37;
            var on = part($this, $this.zl_1 / q.j11_1 + i_7 * 0.5);
            if (on > 0.6)
              continue $l$loop_3;
            var inductionVariable_11 = 0;
            if (inductionVariable_11 < 12)
              do {
                var k_1 = inductionVariable_11;
                inductionVariable_11 = inductionVariable_11 + 1 | 0;
                var t_5 = part($this, $this.zl_1 * 1.4 + k_1 * 0.083) * 0.75;
                var a_7 = k_1 * 2.4;
                var tmp_38 = b_13.ew_1 + (b_13.ew_1 > 2.5 ? -1 : 1) * 0.84 * b_13.gw_1;
                // Inline function 'kotlin.math.cos' call
                var tmp_39 = tmp_38 + Math.cos(a_7) * 0.9 * t_5;
                var tmp_40 = -5.0 + 0.4 + 6.2 * t_5 - 6.5 * t_5 * t_5;
                var tmp_41 = b_13.fw_1 + 0.28 * b_13.gw_1;
                // Inline function 'kotlin.math.sin' call
                var tmp$ret$28 = Math.sin(a_7);
                $this.nn_1.ty(tmp_39, tmp_40, tmp_41 + tmp$ret$28 * 0.5 * t_5, u * (1.3 - t_5), red(c[k_1 % m | 0]), green(c[k_1 % m | 0]), blue(c[k_1 % m | 0]), 1.0, $this.zl_1 * 3 + k_1, 1.0);
              }
               while (inductionVariable_11 < 12);
          }
           while (inductionVariable_10 < last_7);
        break;
      default:
        noWhenBranchMatchedException();
        break;
    }
  }
  function send($this) {
    var all = every($this);
    var n = 0;
    var _iterator__ex2g4s = all.f();
    while (_iterator__ex2g4s.g()) {
      var b = _iterator__ex2g4s.h();
      n = n + imul(b.ry_1, 16) | 0;
    }
    if (n > $this.rn_1.length)
      $this.rn_1 = new Float32Array(imul(n, 3) / 2 | 0);
    var o = 0;
    var _iterator__ex2g4s_0 = all.f();
    while (_iterator__ex2g4s_0.g()) {
      var b_0 = _iterator__ex2g4s_0.h();
      b_0.sy_1 = imul(o, 4);
      var tmp0 = b_0.qy_1;
      var tmp2 = $this.rn_1;
      var tmp4 = o;
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex = imul(b_0.ry_1, 16);
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp = tmp0;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      arrayCopy(tmp, tmp2, tmp4, 0, endIndex);
      o = o + imul(b_0.ry_1, 16) | 0;
    }
    $this.ll_1.k11($this.rn_1, n);
  }
  function draw($this, b, s) {
    s = s === VOID ? b.oy_1 : s;
    if (b.ry_1 > 0 && !(s == null)) {
      $this.ll_1.l11(s.vz_1, s.uz_1, b.sy_1, b.ry_1);
    }
  }
  function squares($this, b) {
    if (b.ry_1 > 0) {
      $this.ll_1.m11($this.wm_1, b.sy_1, b.ry_1);
    }
  }
  function rgb($this, $receiver, n, c, k) {
    k = k === VOID ? 1.0 : k;
    return $this.ll_1.n11($receiver.rt(n), red(c) * k, green(c) * k, blue(c) * k);
  }
  function light($this, p) {
    $this.ll_1.o11(p.rt('uVP'), $this.vn_1);
    $this.ll_1.o11(p.rt('uSunVP'), $this.yn_1);
    $this.ll_1.n11(p.rt('uEye'), $this.zn_1[0], $this.zn_1[1], $this.zn_1[2]);
    $this.ll_1.n11(p.rt('uL'), $this.ao_1[0], $this.ao_1[1], $this.ao_1[2]);
    rgb($this, p, 'uSunC', _get_look__d9xj0s($this).lv_1, 1.02);
    rgb($this, p, 'uSky', _get_look__d9xj0s($this).mv_1, 0.7);
    rgb($this, p, 'uEarth', _get_look__d9xj0s($this).nv_1, 0.64);
    rgb($this, p, 'uFog', _get_look__d9xj0s($this).cv_1);
    $this.ll_1.p11(p.rt('uHaze'), $this.im_1 >= 0 ? 999.0 : $this.po_1 + 14.0);
    $this.ll_1.q11(p.rt('uTexel'), 1.3 / $this.sn_1, 1.3 / $this.sn_1, 9.0E-4, 0.0);
    $this.ll_1.r11(p.rt('uShadow'), 0);
  }
  function draw_0($this, s) {
    var tmp;
    if ($this.im_1 >= 0) {
      tmp = 6.0;
    } else {
      var tmp0 = $this.go_1 + 1.6;
      // Inline function 'kotlin.math.max' call
      var b = ($this.ho_1 + 2.4) * 0.62;
      tmp = Math.max(tmp0, b);
    }
    var r = tmp;
    var cy = $this.im_1 >= 0 ? 0.0 : ($this.ho_1 - 1.0) * 0.4;
    M4_instance.a10($this.wn_1, $this.ao_1[0] * 40, cy + $this.ao_1[1] * 40, $this.ao_1[2] * 40, 0.0, cy, 0.0, 0.0, 1.0, 0.0);
    M4_instance.c10($this.xn_1, -r, r, -r * 1.25, r * 1.25, 5.0, 85.0);
    M4_instance.zz($this.yn_1, $this.xn_1, $this.wn_1);
    $this.ll_1.s11();
    $this.ll_1.t11(true, true, Blend_NONE_getInstance(), Cull_FRONT_getInstance());
    _get_blockShade__gr55at($this).oz();
    $this.ll_1.o11(_get_blockShade__gr55at($this).rt('uSunVP'), $this.yn_1);
    var _iterator__ex2g4s = $this.hn_1.h3().f();
    while (_iterator__ex2g4s.g()) {
      var b_0 = _iterator__ex2g4s.h();
      draw($this, b_0);
    }
    var _iterator__ex2g4s_0 = $this.jn_1.f();
    while (_iterator__ex2g4s_0.g()) {
      var b_1 = _iterator__ex2g4s_0.h();
      draw($this, b_1);
    }
    draw($this, _get_balls__jl05c3($this));
    var tmp_0;
    if ($this.im_1 >= 0) {
      tmp_0 = true;
    } else {
      // Inline function 'kotlin.collections.isNotEmpty' call
      tmp_0 = !$this.km_1.p();
    }
    if (tmp_0) {
      _get_modelShade__natkl5($this).oz();
      $this.ll_1.o11(_get_modelShade__natkl5($this).rt('uSunVP'), $this.yn_1);
      var _iterator__ex2g4s_1 = $this.km_1.h3().f();
      while (_iterator__ex2g4s_1.g()) {
        var b_2 = _iterator__ex2g4s_1.h();
        draw($this, b_2);
      }
    }
    draw2($this, _get_friendShade__mwqp1e($this));
    var c = $this.im_1 >= 0 ? $this.im_1 : _get_look__d9xj0s($this).ev_1;
    $this.ll_1.u11($this.xl_1, $this.yl_1, red(c), green(c), blue(c));
    $this.ll_1.v11();
    // Inline function 'kotlin.math.tan' call
    var x = $this.uo_1 * 0.017453292 / 2;
    var t = Math.tan(x);
    if ($this.im_1 < 0) {
      $this.ll_1.t11(false, false, Blend_NONE_getInstance(), Cull_NONE_getInstance());
      _get_sky__e6gplc($this).oz();
      var tmp_1 = -($this.zn_1[1] - $this.no_1);
      // Inline function 'kotlin.math.sqrt' call
      var x_0 = ($this.zn_1[0] - $this.oo_1) * ($this.zn_1[0] - $this.oo_1) + $this.zn_1[2] * $this.zn_1[2];
      var slope = tmp_1 / Math.sqrt(x_0);
      // Inline function 'kotlin.text.isNotEmpty' call
      var this_0 = $this.pl_1.qh_1;
      var f = charSequenceLength(this_0) > 0;
      $this.ll_1.q11(_get_sky__e6gplc($this).rt('uH'), -slope / t - (f ? 0.26 : 0.0), t * 1.75, 0.52, $this.xl_1 / $this.yl_1);
      $this.ll_1.p11(_get_sky__e6gplc($this).rt('uSun'), $this.pl_1.uh_1 === 1.0 ? 1.0 : 0.0);
      rgb($this, _get_sky__e6gplc($this), 'uTop', _get_look__d9xj0s($this).bv_1);
      rgb($this, _get_sky__e6gplc($this), 'uFar', _get_look__d9xj0s($this).cv_1);
      rgb($this, _get_sky__e6gplc($this), 'uSunC', _get_look__d9xj0s($this).lv_1);
      $this.ll_1.p11(_get_sky__e6gplc($this).rt('uNight'), $this.pl_1.th_1 ? 1.0 : 0.0);
      $this.ll_1.p11(_get_sky__e6gplc($this).rt('uTime'), $this.zl_1);
      squares($this, $this.ln_1);
    }
    $this.ll_1.t11(true, true, Blend_NONE_getInstance(), Cull_BACK_getInstance());
    _get_model__e5yfy0($this).oz();
    light($this, _get_model__e5yfy0($this));
    if ($this.im_1 < 0) {
      var indexedObject = $this.ym_1;
      var inductionVariable = 0;
      var last = indexedObject.length;
      while (inductionVariable < last) {
        var b_3 = indexedObject[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        if (!(b_3 == null)) {
          draw($this, b_3);
        }
      }
      draw($this, _get_pier__dc0o85($this));
      draw($this, _get_base__d46q3e($this));
      draw($this, _get_gun__e698wh($this));
      var tmp0_safe_receiver = $this.an_1;
      if (tmp0_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.let' call
        draw($this, tmp0_safe_receiver);
      }
      draw($this, _get_bomb__d4fje1($this));
    }
    var _iterator__ex2g4s_2 = $this.km_1.h3().f();
    while (_iterator__ex2g4s_2.g()) {
      var b_4 = _iterator__ex2g4s_2.h();
      draw($this, b_4);
    }
    _get_block__jewopo($this).oz();
    light($this, _get_block__jewopo($this));
    if ($this.pl_1.ti_1 < 0) {
      $this.ll_1.n11(_get_block__jewopo($this).rt('uRim'), 0.98, 0.42, 0.36);
    } else {
      rgb($this, _get_block__jewopo($this), 'uRim', $this.pl_1.ti_1);
    }
    $this.ll_1.p11(_get_block__jewopo($this).rt('uTime'), $this.zl_1 % 100.0);
    var _iterator__ex2g4s_3 = $this.jn_1.f();
    while (_iterator__ex2g4s_3.g()) {
      var b_5 = _iterator__ex2g4s_3.h();
      draw($this, b_5);
    }
    var _iterator__ex2g4s_4 = $this.kn_1.f();
    while (_iterator__ex2g4s_4.g()) {
      var b_6 = _iterator__ex2g4s_4.h();
      draw($this, b_6);
    }
    var _iterator__ex2g4s_5 = $this.hn_1.h3().f();
    while (_iterator__ex2g4s_5.g()) {
      var b_7 = _iterator__ex2g4s_5.h();
      draw($this, b_7);
    }
    draw($this, _get_balls__jl05c3($this));
    _get_friend__rvcmjx($this).oz();
    light($this, _get_friend__rvcmjx($this));
    var indexedObject_0 = _get_pals__dbvpjn($this);
    var inductionVariable_0 = 0;
    var last_0 = indexedObject_0.length;
    while (inductionVariable_0 < last_0) {
      var b_8 = indexedObject_0[inductionVariable_0];
      inductionVariable_0 = inductionVariable_0 + 1 | 0;
      draw($this, b_8);
    }
    if ($this.im_1 < 0) {
      $this.ll_1.t11(true, false, Blend_ALPHA_getInstance(), Cull_NONE_getInstance());
      _get_water__9mx4di($this).oz();
      $this.ll_1.o11(_get_water__9mx4di($this).rt('uVP'), $this.vn_1);
      $this.ll_1.o11(_get_water__9mx4di($this).rt('uSunVP'), $this.yn_1);
      $this.ll_1.n11(_get_water__9mx4di($this).rt('uEye'), $this.zn_1[0], $this.zn_1[1], $this.zn_1[2]);
      rgb($this, _get_water__9mx4di($this), 'uSea', _get_look__d9xj0s($this).dv_1);
      rgb($this, _get_water__9mx4di($this), 'uDeep', _get_look__d9xj0s($this).ev_1);
      rgb($this, _get_water__9mx4di($this), 'uFar', _get_look__d9xj0s($this).cv_1);
      rgb($this, _get_water__9mx4di($this), 'uFoam', _get_look__d9xj0s($this).fv_1);
      rgb($this, _get_water__9mx4di($this), 'uSunC', _get_look__d9xj0s($this).lv_1);
      $this.ll_1.p11(_get_water__9mx4di($this).rt('uTime'), $this.zl_1 % 1000.0);
      $this.ll_1.q11(_get_water__9mx4di($this).rt('uTexel'), 1.3 / $this.sn_1, 1.3 / $this.sn_1, 9.0E-4, 0.0);
      $this.ll_1.r11(_get_water__9mx4di($this).rt('uShadow'), 0);
      var n = 0;
      var tmp2_safe_receiver = s == null ? null : s.lb_1;
      var tmp3_safe_receiver = tmp2_safe_receiver == null ? null : tmp2_safe_receiver.pg_1;
      if (tmp3_safe_receiver == null)
        null;
      else {
        // Inline function 'kotlin.collections.forEach' call
        var _iterator__ex2g4s_6 = tmp3_safe_receiver.f();
        while (_iterator__ex2g4s_6.g()) {
          var element = _iterator__ex2g4s_6.h();
          if (n < 4) {
            var x_1 = element.m10_1 / 100.0;
            var z = element.o10_1 / 100.0;
            var tmp_2 = _get_water__9mx4di($this);
            var _unary__edvuaz = n;
            n = _unary__edvuaz + 1 | 0;
            var tmp_3 = tmp_2.rt('uRing' + _unary__edvuaz);
            var tmp_4 = x_1 * s.hc_1 - z * s.ic_1;
            var tmp_5 = x_1 * s.ic_1 + z * s.hc_1;
            var tmp0_0 = element.p10_1;
            // Inline function 'kotlin.let' call
            var it = element.q10_1;
            // Inline function 'kotlin.math.min' call
            var b_9 = it === 0 ? element.p10_1 : it;
            var tmp$ret$11 = Math.min(tmp0_0, b_9);
            $this.ll_1.q11(tmp_3, tmp_4, tmp_5, coerceIn(tmp$ret$11 / 100.0 * 0.42, 0.2, 0.8) * 1.5, n * 0.37);
          }
        }
      }
      var _iterator__ex2g4s_7 = $this.ql_1.tu_1.f();
      while (_iterator__ex2g4s_7.g()) {
        var q = _iterator__ex2g4s_7.h();
        if (n < 7) {
          var tmp_6 = _get_water__9mx4di($this);
          var _unary__edvuaz_0 = n;
          n = _unary__edvuaz_0 + 1 | 0;
          $this.ll_1.q11(tmp_6.rt('uRing' + _unary__edvuaz_0), q.ew_1, q.fw_1, q.gw_1, q.hw_1);
        }
      }
      while (n < 7) {
        var tmp_7 = _get_water__9mx4di($this);
        var _unary__edvuaz_1 = n;
        n = _unary__edvuaz_1 + 1 | 0;
        $this.ll_1.q11(tmp_7.rt('uRing' + _unary__edvuaz_1), 0.0, 0.0, 0.0, 0.0);
      }
      $this.ll_1.w11(_get_sea__e6gkki($this).vz_1, _get_sea__e6gkki($this).uz_1);
    }
    $this.ll_1.t11(true, false, Blend_ALPHA_getInstance(), Cull_NONE_getInstance());
    _get_blob__d4dnwu($this).oz();
    $this.ll_1.o11(_get_blob__d4dnwu($this).rt('uVP'), $this.vn_1);
    squares($this, $this.mn_1);
    // Inline function 'kotlin.collections.isNotEmpty' call
    if (!$this.in_1.p()) {
      $this.ll_1.t11(true, true, Blend_ALPHA_getInstance(), Cull_BACK_getInstance());
      _get_block__jewopo($this).oz();
      var _iterator__ex2g4s_8 = $this.in_1.h3().f();
      while (_iterator__ex2g4s_8.g()) {
        var b_10 = _iterator__ex2g4s_8.h();
        draw($this, b_10);
      }
    }
    var rx = $this.tn_1[0];
    var ry = $this.tn_1[4];
    var rz = $this.tn_1[8];
    var ux = $this.tn_1[1];
    var uy = $this.tn_1[5];
    var uz = $this.tn_1[9];
    $this.ll_1.t11(true, false, Blend_ALPHA_getInstance(), Cull_NONE_getInstance());
    _get_part__dbvu0o($this).oz();
    $this.ll_1.o11(_get_part__dbvu0o($this).rt('uVP'), $this.vn_1);
    $this.ll_1.n11(_get_part__dbvu0o($this).rt('uRight'), rx, ry, rz);
    $this.ll_1.n11(_get_part__dbvu0o($this).rt('uUp'), ux, uy, uz);
    $this.ll_1.n11(_get_part__dbvu0o($this).rt('uLv'), -0.55, 0.75, 0.36);
    squares($this, $this.nn_1);
    $this.ll_1.t11(false, false, Blend_ALPHA_getInstance(), Cull_NONE_getInstance());
    squares($this, $this.on_1);
    if ($this.pn_1.ry_1 > 0) {
      $this.ll_1.t11(false, false, Blend_PREMULTIPLIED_getInstance(), Cull_NONE_getInstance());
      _get_glyph__h1hxaz($this).oz();
      $this.ll_1.o11(_get_glyph__h1hxaz($this).rt('uVP'), $this.vn_1);
      $this.ll_1.n11(_get_glyph__h1hxaz($this).rt('uRight'), rx, ry, rz);
      $this.ll_1.n11(_get_glyph__h1hxaz($this).rt('uUp'), ux, uy, uz);
      $this.ll_1.x11();
      $this.ll_1.r11(_get_glyph__h1hxaz($this).rt('uTex'), 0);
      squares($this, $this.pn_1);
    }
  }
  function draw2($this, p) {
    p.oz();
    $this.ll_1.o11(p.rt('uSunVP'), $this.yn_1);
    var indexedObject = _get_pals__dbvpjn($this);
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var b = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      draw($this, b, b.py_1);
    }
  }
  function Companion_18() {
    Companion_instance_18 = this;
    var tmp = this;
    var tmp_0 = plus(drop(get_PROPS(), 2), listOf_0(['gun', 'gun_base', 'pier', 'bomb']));
    // Inline function 'kotlin.collections.flatMap' call
    var tmp0 = numberRangeToNumber(0, 7);
    // Inline function 'kotlin.collections.flatMapTo' call
    var destination = ArrayList_init_$Create$();
    var inductionVariable = tmp0.x9_1;
    var last = tmp0.y9_1;
    if (inductionVariable <= last)
      do {
        var element = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var it = element;
        var list = listOf_0(['pal' + it, 'pal' + it + '_lo']);
        addAll(destination, list);
      }
       while (!(element === last));
    tmp.y11_1 = plus(tmp_0, destination);
    this.z11_1 = 0.017453292;
    this.a12_1 = 0.25307274;
    this.b12_1 = 30.0;
    this.c12_1 = 0.22;
    this.d12_1 = -5.0;
    this.e12_1 = 4871288;
    this.f12_1 = 0.016666668;
    this.g12_1 = 0.98;
    this.h12_1 = 10.1;
    this.i12_1 = 0.62;
    this.j12_1 = 0.37;
    this.k12_1 = 10.4;
    this.l12_1 = 1.1;
    this.m12_1 = 9.4;
  }
  protoOf(Companion_18).n12 = function (feast_0) {
    var tmp;
    if (feast_0 == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = feast(feast_0);
    }
    var tmp1_safe_receiver = tmp;
    var tmp2_elvis_lhs = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.o12();
    return tmp2_elvis_lhs == null ? emptyList() : tmp2_elvis_lhs;
  };
  var Companion_instance_18;
  function Companion_getInstance_18() {
    if (Companion_instance_18 == null)
      new Companion_18();
    return Companion_instance_18;
  }
  function aim$see(this$0, x0, x1, y0, y1, a, b, c) {
    toScreen(this$0, a, b, c);
    var tmp0 = x0._v;
    // Inline function 'kotlin.math.min' call
    var b_0 = this$0.xo_1[0];
    x0._v = Math.min(tmp0, b_0);
    var tmp0_0 = x1._v;
    // Inline function 'kotlin.math.max' call
    var b_1 = this$0.xo_1[0];
    x1._v = Math.max(tmp0_0, b_1);
    var tmp0_1 = y0._v;
    // Inline function 'kotlin.math.min' call
    var b_2 = this$0.xo_1[1];
    y0._v = Math.min(tmp0_1, b_2);
    var tmp0_2 = y1._v;
    // Inline function 'kotlin.math.max' call
    var b_3 = this$0.xo_1[1];
    y1._v = Math.max(tmp0_2, b_3);
  }
  function Scene(gpu, mesh, tick) {
    Companion_getInstance_18();
    this.ll_1 = gpu;
    this.ml_1 = mesh;
    this.nl_1 = tick;
    this.ol_1 = null;
    this.pl_1 = get_USUAL()[0];
    this.ql_1 = new Bay(this.pl_1, 1);
    this.rl_1 = new Fx();
    this.sl_1 = null;
    this.tl_1 = 0.0;
    this.ul_1 = 0.0;
    this.vl_1 = 1.0;
    this.wl_1 = 1.0;
    this.xl_1 = 1;
    this.yl_1 = 1;
    this.zl_1 = 0.0;
    this.am_1 = false;
    this.bm_1 = false;
    this.cm_1 = -1;
    this.dm_1 = false;
    this.em_1 = new Float32Array(3);
    this.fm_1 = false;
    this.gm_1 = new Float32Array(3);
    this.hm_1 = false;
    this.im_1 = -1;
    this.jm_1 = ArrayList_init_$Create$();
    this.km_1 = HashMap_init_$Create$();
    this.wm_1 = 0;
    var tmp = this;
    // Inline function 'kotlin.arrayOfNulls' call
    var size = get_ALL().i();
    tmp.ym_1 = Array(size);
    this.zm_1 = HashMap_init_$Create$();
    this.an_1 = null;
    this.hn_1 = HashMap_init_$Create$();
    this.in_1 = HashMap_init_$Create$();
    this.jn_1 = emptyList();
    this.kn_1 = emptyList();
    this.ln_1 = new Batch(null);
    this.mn_1 = new Batch(null);
    this.nn_1 = new Batch(null);
    this.on_1 = new Batch(null);
    this.pn_1 = new Batch(null);
    this.qn_1 = false;
    this.rn_1 = new Float32Array(9600);
    this.sn_1 = 2048;
    this.tn_1 = new Float32Array(16);
    this.un_1 = new Float32Array(16);
    this.vn_1 = new Float32Array(16);
    this.wn_1 = new Float32Array(16);
    this.xn_1 = new Float32Array(16);
    this.yn_1 = new Float32Array(16);
    this.zn_1 = new Float32Array(3);
    var tmp_0 = this;
    // Inline function 'kotlin.floatArrayOf' call
    // Inline function 'kotlin.also' call
    var this_0 = new Float32Array([-0.46, 0.78, 0.52]);
    // Inline function 'kotlin.math.sqrt' call
    var x = this_0[0] * this_0[0] + this_0[1] * this_0[1] + this_0[2] * this_0[2];
    var l = 1 / Math.sqrt(x);
    var inductionVariable = 0;
    if (inductionVariable <= 2)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        this_0[i] = this_0[i] * l;
      }
       while (inductionVariable <= 2);
    tmp_0.ao_1 = this_0;
    this.bo_1 = 0.0;
    this.co_1 = 0.05;
    this.do_1 = 0.0;
    this.eo_1 = 0;
    this.fo_1 = 0.0;
    this.go_1 = 3.0;
    this.ho_1 = 4.0;
    this.io_1 = -0.6;
    this.jo_1 = 2.0;
    this.ko_1 = 0.0;
    this.lo_1 = 30.0;
    this.mo_1 = 0.0;
    this.no_1 = 0.0;
    this.oo_1 = 0.0;
    this.po_1 = 30.0;
    this.qo_1 = true;
    this.ro_1 = false;
    this.so_1 = 0.25307274;
    this.to_1 = 0.0;
    this.uo_1 = 30.0;
    this.vo_1 = 0.0;
    this.wo_1 = 0.0;
    this.xo_1 = new Float32Array(4);
    this.yo_1 = new Float32Array(3);
    this.zo_1 = 1 / 60.0;
    this.ap_1 = new Float32Array(300);
    this.bp_1 = 0;
    this.cp_1 = 0.0;
    this.dp_1 = new Float32Array(4);
    this.ep_1 = null;
    this.fp_1 = new Float64Array(3);
    this.gp_1 = new Float32Array(3);
  }
  protoOf(Scene).nq = function (id) {
    var tmp1_safe_receiver = this.sl_1;
    if (!(id == (tmp1_safe_receiver == null ? null : tmp1_safe_receiver.qh_1))) {
      var tmp = this;
      var tmp_0;
      if (id == null) {
        tmp_0 = null;
      } else {
        // Inline function 'kotlin.let' call
        tmp_0 = feast(id);
      }
      tmp.sl_1 = tmp_0;
    }
  };
  protoOf(Scene).nr = function () {
    return this.xl_1;
  };
  protoOf(Scene).oq = function (v) {
    this.cm_1 = v;
    if (v >= 0) {
      dress_0(this, v);
    }
  };
  protoOf(Scene).hp = function (s, t, cut) {
    this.im_1 = -1;
    var tmp0_safe_receiver = this.ol_1;
    var same = (tmp0_safe_receiver == null ? null : tmp0_safe_receiver.lb_1) === s.lb_1;
    this.ol_1 = s;
    dress_0(this, this.cm_1 >= 0 ? this.cm_1 : t);
    if (cut) {
      this.rl_1.o2();
    }
    this.eo_1 = s.ub_1;
    if (!same) {
      if (this.qn_1) {
        stock(this, s.lb_1);
      }
      measure(this, s.lb_1);
      this.qo_1 = cut;
    }
    aim_0(this);
  };
  protoOf(Scene).aq = function () {
    this.rl_1.ux_1 = 1.7;
  };
  protoOf(Scene).p12 = function () {
    this.qn_1 = true;
    var k = get_entries_1();
    this.lm_1 = new Program(this.ll_1, Shaders_instance.j13(k.n(0)), Shaders_instance.k13());
    this.mm_1 = new Program(this.ll_1, Shaders_instance.j13(k.n(1)), Shaders_instance.y12_1);
    this.nm_1 = new Program(this.ll_1, Shaders_instance.j13(k.n(2)), Shaders_instance.k13());
    this.om_1 = new Program(this.ll_1, Shaders_instance.l13(k.n(0)), '#version 300 es\nprecision mediump float; void main(){}');
    this.pm_1 = new Program(this.ll_1, Shaders_instance.l13(k.n(1)), '#version 300 es\nprecision mediump float; void main(){}');
    this.qm_1 = new Program(this.ll_1, Shaders_instance.l13(k.n(2)), '#version 300 es\nprecision mediump float; void main(){}');
    this.rm_1 = new Program(this.ll_1, '#version 300 es\nlayout(location=0) in vec2 aQ; out vec2 vP; void main(){ vP=aQ; gl_Position=vec4(aQ,.9999,1.); }', '#version 300 es\nprecision highp float; in vec2 vP; out vec4 o; uniform vec3 uTop, uFar, uSunC; uniform vec4 uH; uniform float uNight, uTime, uSun;                 // uSun: 0 for a sky without sun and moon\nfloat h1(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }\nvoid main(){ float y=(vP.y-uH.x)*uH.y; vec3 c=mix(uFar*uFar,uTop*uTop,1.-exp(-max(y,0.)*3.2)); vec2 s=vec2((vP.x-uH.z)*uH.w,vP.y-uH.x-.26/uH.y)*uH.y; float r=length(s), disc=smoothstep(.092,.084,r)*uSun;\n  c+=uSunC*(.55*exp(-r*r*34.)+.22*exp(-r*3.2))*(1.-.55*uNight)*smoothstep(.0,.2,y)*(.3+.7*uSun); c=mix(c,vec3(1.,.98,.92),disc*(uNight>.5?1.:.9));\n  if(uNight>.5){ vec2 g=vec2(vP.x*uH.w,vP.y)*uH.y*22.; vec2 i=floor(g), f=fract(g)-.5; float a=h1(i); vec2 e=vec2(h1(i+3.1),h1(i+7.7))*.7-.35; c+=step(.82,a)*smoothstep(.09,.0,length(f-e))*(.5+.5*sin(uTime*(1.+a*3.)+a*40.))*smoothstep(.0,.3*uSun+.03,y)*(1.-disc); }\n  o=vec4(sqrt(c),1.); }\n');
    this.sm_1 = new Program(this.ll_1, '#version 300 es\nlayout(location=0) in vec3 aPos; uniform mat4 uVP, uSunVP; out vec3 vW; out vec3 vS; void main(){ vW=aPos; vec4 s=uSunVP*vec4(aPos,1.); vS=s.xyz*.5+.5; gl_Position=uVP*vec4(aPos,1.); }', '#version 300 es\nprecision highp float;\n\nuniform highp sampler2DShadow uShadow; uniform vec4 uTexel;\nfloat sun(vec3 s){\n  if(s.x<0.||s.y<0.||s.x>1.||s.y>1.||s.z>1.) return 1.;\n  float z=s.z-uTexel.z; vec2 t=uTexel.xy*.9;\n  return (texture(uShadow,vec3(s.xy+vec2(-t.x,-.4*t.y),z))+texture(uShadow,vec3(s.xy+vec2(.4*t.x,-t.y),z))+texture(uShadow,vec3(s.xy+vec2(t.x,.4*t.y),z))+texture(uShadow,vec3(s.xy+vec2(-.4*t.x,t.y),z)))*.25;\n}\n\nin vec3 vW; in vec3 vS; out vec4 o; uniform vec3 uEye, uSea, uDeep, uFar, uFoam, uSunC; uniform float uTime; uniform vec4 uRing0,uRing1,uRing2,uRing3,uRing4,uRing5,uRing6;\nfloat wave(vec2 p){ float t=uTime*.5; p+=vec2(sin(p.y*1.3+t),cos(p.x*1.1-t*.8))*.42; vec2 q=p*1.05; float a=sin(q.x+t)+sin(q.y*1.2-t*.7)+sin((q.x+q.y)*.8+t*.6)+sin(length(q*.6)-t); return a*.25; }\nfloat ring(vec4 r, vec2 p){ if(r.z<=0.) return 0.; float d=length(p-r.xy)-r.z, a=atan(p.y-r.y,p.x-r.x), n=.09*sin(a*5.+uTime*.9)+.05*sin(a*9.-uTime*1.3); float f=smoothstep(.20,.12,abs(d-.12+n)); float e=fract(uTime*.22+r.w); return max(f,(1.-e)*.75*smoothstep(.09,.03,abs(d+n-.2-e*1.1))); }\nvoid main(){ vec2 p=vW.xz; float d=length(uEye-vW); float far=smoothstep(22.,78.,d); vec3 c=mix(uSea*uSea,uDeep*uDeep,smoothstep(16.,52.,d)); float v=wave(p*1.15), v2=wave(p.yx*.62+7.); c*=.94+.12*v2; float w=clamp(d*.0045,.03,.3); float l=smoothstep(.10+w,.02,abs(v-.12))*(1.-far); c=mix(c,uFoam,l*.34); float g=smoothstep(.82,.95,v2*.5+v*.62+.18)*(1.-far); c+=g*.25*uSunC;\n  float f=max(max(max(ring(uRing0,p),ring(uRing1,p)),max(ring(uRing2,p),ring(uRing3,p))),max(max(ring(uRing4,p),ring(uRing5,p)),ring(uRing6,p))); float s=sun(vS); c*=mix(.62,1.,s); c=mix(c,uFoam,f*.85*mix(.75,1.,s)); c=mix(c,uFar*uFar,smoothstep(45.,150.,d)); o=vec4(sqrt(c),mix(.86,1.,clamp(d*.03-.4,0.,1.))); }\n');
    this.tm_1 = new Program(this.ll_1, '#version 300 es\n\nlayout(location=0) in vec2 aQ; layout(location=4) in vec4 i0; layout(location=5) in vec4 i1; uniform mat4 uVP; out vec2 vP; flat out vec3 vH;\nvoid main(){ vec2 h=i1.xy+.3; vP=aQ*h; vH=i1.xyz; float c=cos(i0.w), s=sin(i0.w); vec2 q=vec2(vP.x*c-vP.y*s, vP.x*s+vP.y*c); gl_Position=uVP*vec4(i0.x+q.x, i0.y+.012, i0.z+q.y, 1.); }\n', '#version 300 es\nprecision mediump float; in vec2 vP; flat in vec3 vH; out vec4 o;\nvoid main(){ vec2 q=abs(vP)-vH.xy+.1; float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.1; float a=1.-smoothstep(-.12,.28,d); o=vec4(.05,.06,.16,a*a*vH.z); }\n');
    this.um_1 = new Program(this.ll_1, '#version 300 es\n\nlayout(location=0) in vec2 aQ; layout(location=4) in vec4 i0; layout(location=5) in vec4 i1; layout(location=6) in vec4 i2; uniform mat4 uVP; uniform vec3 uRight, uUp; out vec2 vP; out vec4 vC; flat out vec3 vK;\nvoid main(){ float c=cos(i2.x), s=sin(i2.x); vec2 q=aQ; vP=q; if(i2.y==2.) q.y*=cos(i2.w); if(i2.y==7.) q.x*=.3+.7*abs(cos(i2.w)); if(i2.y==9.) q.y*=.62; q=vec2(q.x*c-q.y*s,q.x*s+q.y*c)*i0.w; vC=i1; vK=vec3(i2.y,i2.z,i2.w); vec3 r=uRight, u=uUp; if(i2.y==4.||i2.y==6.){ r=vec3(1.,0.,0.); u=vec3(0.,0.,-1.); } gl_Position=uVP*vec4(i0.xyz+r*q.x+u*q.y,1.); }\n', '#version 300 es\nprecision highp float; in vec2 vP; in vec4 vC; flat in vec3 vK; out vec4 o; uniform vec3 uLv;\nfloat star(vec2 p){ p.x=abs(p.x); const vec2 a=vec2(.809,-.588), b=vec2(-.809,-.588); p-=2.*max(dot(a,p),0.)*a; p-=2.*max(dot(b,p),0.)*b; p.x=abs(p.x); p.y-=.92; vec2 ba=vec2(.5878*.42,-.92+.42*.8090); float t=clamp(dot(p,ba)/dot(ba,ba),0.,1.); return length(p-ba*t)*sign(p.y*ba.x-p.x*ba.y); }\nvoid main(){ float r=length(vP), k=vK.x; vec3 c=vC.rgb; float a=0.;\n  if(k>10.5){ float g=max(0.,1.-r), d=r*2.6, w=fwidth(d); vec2 q=vP*2.6; float m=smoothstep(1.,1.-w*1.5,d), t=1.; if(vK.z>.5){ t=smoothstep(.86-w,.86+w,length(q+vec2(.40,-.26))); } else { c*=1.-.07*smoothstep(.30,.22,length(q-vec2(.35,.30)))-.06*smoothstep(.22,.15,length(q+vec2(.40,.05)))-.05*smoothstep(.17,.11,length(q+vec2(-.12,.52))); } c=mix(vC.rgb,c,m); a=max(m*t,.42*g*g); }\n  else if(k<.5||k>8.5){ if(r>1.) discard; float w=.035*sin(vP.x*5.+vK.z*5.)*sin(vP.y*4.+vK.z*9.); float z=sqrt(max(1.-r*r,0.)); vec3 n=vec3(vP,z); float l=dot(n,uLv)*.5+.5; c=mix(c*vec3(.80,.85,.95),c,smoothstep(.15,.8,l)); a=smoothstep(1.,k>8.5?.62:.70,r+w+max(vK.y-.45,0.)*.9); }\n  else if(k<1.5){ float d=star(vP); float w=fwidth(d)*1.2; a=smoothstep(w,-w,d); c+=.35*smoothstep(-.1,-.4,d); }\n  else if(k<2.5){ vec2 q=abs(vP)-vec2(.62,.95); a=step(max(q.x,q.y),0.); c*=.8+.35*abs(cos(vK.z)); }\n  else if(k<3.5){ float g=max(0.,1.-r); a=g*g*1.6+pow(max(0.,1.-abs(vP.x)*9.),2.)*max(0.,1.-abs(vP.y))+pow(max(0.,1.-abs(vP.y)*9.),2.)*max(0.,1.-abs(vP.x)); a=min(a,1.); }\n  else if(k<4.5){ float t=abs(r-.82); a=smoothstep(.17,.05,t); }\n  else if(k<6.5){ float g=max(0.,1.-r); a=k<5.5?min(1.,g*g*2.4):g*g*(3.-2.*g); }\n  else if(k<7.5){ vec2 q=abs(vP); float d=length(q+vec2(.68,0.))-1.21; a=smoothstep(.05,-.05,d); c*=.86+.2*smoothstep(.02,.09,q.x); }\n  else { float w=fwidth(r)*1.5; a=smoothstep(1.,1.-w,r); c=mix(c*.55,c,smoothstep(.80+w,.80-w,r)); }\n  a*=vC.a; if(a<.004) discard; o=vec4(c,a); }\n');
    this.vm_1 = new Program(this.ll_1, '#version 300 es\n\nlayout(location=0) in vec2 aQ; layout(location=4) in vec4 i0; layout(location=5) in vec4 i1; layout(location=6) in vec4 i2; layout(location=7) in vec4 i3; uniform mat4 uVP; uniform vec3 uRight, uUp; out vec2 vT; out vec4 vC;\nvoid main(){ vec3 r=uRight,u=uUp; if(i0.w>.5){ r=vec3(1.,0.,0.); u=vec3(0.,0.,-1.); } vT=mix(i2.xy,i2.zw,vec2(aQ.x*.5+.5,.5-aQ.y*.5)); vC=i3; gl_Position=uVP*vec4(i0.xyz+r*(i1.x+aQ.x*i1.z)+u*(i1.y+aQ.y*i1.w),1.); }\n', '#version 300 es\nprecision mediump float; in vec2 vT; in vec4 vC; uniform sampler2D uTex; out vec4 o; void main(){ vec4 t=texture(uTex,vT); o=t*vec4(vC.rgb*vC.a,vC.a); if(o.a<.004) discard; }');
    this.wm_1 = this.ll_1.m13();
    var y = -5.0;
    var tmp = this;
    // Inline function 'kotlin.apply' call
    var this_0 = new Solid();
    var a = this_0.n13(-190.0, y, 40.0, 0.0, 1.0, 0.0, 0.0, 0.0, 1.0, 1.0, 1.0, 0);
    var b = this_0.n13(190.0, y, 40.0, 0.0, 1.0, 0.0, 0.0, 0.0, 1.0, 1.0, 1.0, 0);
    var c = this_0.n13(190.0, y, -190.0, 0.0, 1.0, 0.0, 0.0, 0.0, 1.0, 1.0, 1.0, 0);
    var d = this_0.n13(-190.0, y, -190.0, 0.0, 1.0, 0.0, 0.0, 0.0, 1.0, 1.0, 1.0, 0);
    this_0.o13(a, b, c);
    this_0.o13(a, c, d);
    tmp.xm_1 = this_0.k10(this.ll_1);
    var tmp_0 = this;
    var tmp_1 = 0;
    var tmp_2 = get_ALL().i();
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_3 = Array(tmp_2);
    while (tmp_1 < tmp_2) {
      var tmp_4 = tmp_1;
      var tmp_5;
      switch (tmp_4) {
        case 0:
          // Inline function 'kotlin.let' call

          var it = (new Solid()).p13().k10(this.ll_1);
          tmp_5 = new Batch(it, it);
          break;
        case 1:
          // Inline function 'kotlin.let' call

          var it_0 = (new Solid()).q13(24, 7, 0.05).k10(this.ll_1);
          tmp_5 = new Batch(it_0, it_0);
          break;
        default:
          tmp_5 = tmp_4 < get_PROPS().i() ? load(this, get_PROPS().n(tmp_4)) : null;
          break;
      }
      tmp_3[tmp_4] = tmp_5;
      tmp_1 = tmp_1 + 1 | 0;
    }
    tmp_0.ym_1 = tmp_3;
    this.zm_1.o2();
    wear(this);
    this.bn_1 = load(this, 'gun');
    this.cn_1 = load(this, 'gun_base');
    this.dn_1 = load(this, 'pier');
    this.en_1 = load(this, 'bomb');
    var tmp_6 = this;
    // Inline function 'kotlin.let' call
    var it_1 = (new Solid()).r13(1.0).k10(this.ll_1);
    tmp_6.fn_1 = new Batch(it_1, it_1);
    var tmp_7 = this;
    var tmp_8 = 0;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_9 = Array(8);
    while (tmp_8 < 8) {
      var tmp_10 = tmp_8;
      var a_0 = Companion_instance_17.sz(this.ll_1, this.ml_1('pal' + tmp_10));
      tmp_9[tmp_10] = new Batch(a_0, Companion_instance_17.sz(this.ll_1, this.ml_1('pal' + tmp_10 + '_lo')));
      tmp_8 = tmp_8 + 1 | 0;
    }
    tmp_7.gn_1 = tmp_9;
    this.ll_1.s13(this.sn_1);
    this.hn_1.o2();
    this.in_1.o2();
    this.jn_1 = emptyList();
    this.kn_1 = emptyList();
    this.km_1.o2();
    var tmp0_safe_receiver = this.ol_1;
    if (tmp0_safe_receiver == null)
      null;
    else {
      // Inline function 'kotlin.let' call
      stock(this, tmp0_safe_receiver.lb_1);
    }
    var _iterator__ex2g4s = this.jm_1.f();
    while (_iterator__ex2g4s.g()) {
      var t = _iterator__ex2g4s.h();
      extra(this, t.t13_1);
    }
  };
  protoOf(Scene).c14 = function (width, height) {
    if (this.vl_1 <= 1.0) {
      this.vl_1 = width;
      this.wl_1 = height;
    } else if (this.xl_1 > 1 && this.yl_1 > 1) {
      var a = width / this.xl_1;
      var b = height / this.yl_1;
      this.tl_1 = this.tl_1 * a;
      this.vl_1 = this.vl_1 * a;
      this.ul_1 = this.ul_1 * b;
      this.wl_1 = this.wl_1 * b;
    }
    this.xl_1 = width;
    this.yl_1 = height;
    this.qo_1 = true;
    aim_0(this);
  };
  protoOf(Scene).d14 = function (l, t, r, b) {
    if (l === this.tl_1 && t === this.ul_1 && r === this.vl_1 && b === this.wl_1)
      return Unit_instance;
    this.tl_1 = l;
    this.ul_1 = t;
    this.vl_1 = r;
    this.wl_1 = b;
    aim_0(this);
  };
  protoOf(Scene).mr = function (x, y, z) {
    toScreen(this, x, y, z);
    // Inline function 'kotlin.floatArrayOf' call
    return new Float32Array([this.xo_1[0], this.xo_1[1], this.xo_1[3] > 0 ? 1.0 : 0.0]);
  };
  protoOf(Scene).lp = function (px, py) {
    var tmp0_elvis_lhs = this.ol_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var s = tmp;
    ray(this, px, py, this.yo_1);
    var world = s.nb_1;
    var best = 1.0E9;
    var ca = s.hc_1;
    var sa = s.ic_1;
    var ex = this.zn_1[0] * ca + this.zn_1[2] * sa;
    var ez = this.zn_1[2] * ca - this.zn_1[0] * sa;
    var ey = this.zn_1[1];
    var dx = this.yo_1[0] * ca + this.yo_1[2] * sa;
    var dz = this.yo_1[2] * ca - this.yo_1[0] * sa;
    var dy = this.yo_1[1];
    var inductionVariable = s.pb_1;
    var last = s.qb_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (s.rb_1[i] === 0) {
          var o = imul(i, 9);
          var r = world.we_1;
          var rx = ex - world.yd_1[i];
          var ry = ey - world.zd_1[i];
          var rz = ez - world.ae_1[i];
          var t0 = 0.0;
          var t1 = 1.0E9;
          // Inline function 'kotlin.doubleArrayOf' call
          var e = new Float64Array([world.vd_1[i], world.wd_1[i], world.xd_1[i]]);
          var ok = true;
          var inductionVariable_0 = 0;
          if (inductionVariable_0 <= 2)
            do {
              var k = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              var p = rx * r[o + imul(k, 3) | 0] + ry * r[(o + imul(k, 3) | 0) + 1 | 0] + rz * r[(o + imul(k, 3) | 0) + 2 | 0];
              var v = dx * r[o + imul(k, 3) | 0] + dy * r[(o + imul(k, 3) | 0) + 1 | 0] + dz * r[(o + imul(k, 3) | 0) + 2 | 0];
              var g = e[k] + 0.05;
              // Inline function 'kotlin.math.abs' call
              if (Math.abs(v) < 1.0E-9) {
                // Inline function 'kotlin.math.abs' call
                if (Math.abs(p) > g)
                  ok = false;
              } else {
                var a = (-g - p) / v;
                var b = (g - p) / v;
                var tmp0 = t0;
                // Inline function 'kotlin.math.min' call
                // Inline function 'kotlin.math.max' call
                var b_0 = Math.min(a, b);
                t0 = Math.max(tmp0, b_0);
                var tmp0_0 = t1;
                // Inline function 'kotlin.math.max' call
                // Inline function 'kotlin.math.min' call
                var b_1 = Math.max(a, b);
                t1 = Math.min(tmp0_0, b_1);
              }
            }
             while (inductionVariable_0 <= 2);
          if (ok && t0 < t1 && t0 < best)
            best = t0;
        }
      }
       while (inductionVariable < last);
    var t = best < 1.0E9 ? best + 0.12 : -this.zn_1[2] / this.yo_1[2];
    this.em_1[0] = coerceIn(this.zn_1[0] + this.yo_1[0] * t, -7.0, 7.0);
    this.em_1[1] = coerceIn(this.zn_1[1] + this.yo_1[1] * t, -1.5, 11.0);
    this.em_1[2] = coerceIn(this.zn_1[2] + this.yo_1[2] * t, -5.0, 5.0);
  };
  protoOf(Scene).kp = function () {
    toScreen(this, 0.0, 0.98, 10.1);
    return this.xo_1[1];
  };
  protoOf(Scene).ir = function (px, py) {
    toScreen(this, 0.0, 0.98, 10.1);
    var a = this.xo_1[0];
    var b = this.xo_1[1];
    toScreen(this, 1.1, 0.98, 10.1);
    // Inline function 'kotlin.math.abs' call
    var x = this.xo_1[0] - a;
    var r = Math.abs(x);
    var tmp;
    if (py > b - r * 0.8 && py < b + r * 1.7) {
      // Inline function 'kotlin.math.abs' call
      var x_0 = px - a;
      tmp = Math.abs(x_0) < r * 1.05;
    } else {
      tmp = false;
    }
    if (tmp)
      return true;
    toScreen(this, -1.12, 0.37 + 0.3, 9.3);
    return (px - this.xo_1[0]) * (px - this.xo_1[0]) + (py - this.xo_1[1]) * (py - this.xo_1[1]) < r * r * 0.3;
  };
  protoOf(Scene).e14 = function (raw) {
    var mark = Monotonic_instance.i7();
    // Inline function 'kotlin.math.min' call
    var r = Math.min(raw, 0.1);
    var tmp = this;
    var tmp_0;
    // Inline function 'kotlin.math.abs' call
    var x = r - this.zo_1;
    if (Math.abs(x) < this.zo_1 * 0.6) {
      tmp_0 = this.zo_1 + (r - this.zo_1) * 0.12;
    } else {
      tmp_0 = r;
    }
    tmp.zo_1 = tmp_0;
    var tmp_1;
    if (this.am_1) {
      tmp_1 = 0.0;
    } else {
      // Inline function 'kotlin.math.min' call
      var a = this.zo_1;
      tmp_1 = Math.min(a, 0.05);
    }
    var dt = tmp_1;
    var _unary__edvuaz = this.bp_1;
    this.bp_1 = _unary__edvuaz + 1 | 0;
    this.ap_1[_unary__edvuaz] = raw * 1000;
    if (this.bp_1 === this.ap_1.length) {
      this.bp_1 = 0;
      var s = sortedArray(this.ap_1);
      var tmp_2 = this;
      // Inline function 'kotlin.floatArrayOf' call
      tmp_2.dp_1 = new Float32Array([average(s), s[285], s[297], this.cp_1 / 300]);
      this.cp_1 = 0.0;
      var tmp0_safe_receiver = this.ep_1;
      if (tmp0_safe_receiver == null)
        null;
      else
        tmp0_safe_receiver(this.dp_1);
    }
    this.zl_1 = this.zl_1 + dt;
    var s_0 = this.ol_1;
    if (s_0 == null && this.im_1 < 0) {
      this.ll_1.u11(this.xl_1, this.yl_1, red(_get_look__d9xj0s(this).cv_1), green(_get_look__d9xj0s(this).cv_1), blue(_get_look__d9xj0s(this).cv_1));
      this.nl_1(dt);
      return Unit_instance;
    }
    if (!(s_0 == null) && this.im_1 < 0) {
      s_0.f14(dt);
      heed(this, s_0);
      this.rl_1.iy(s_0.ob_1);
      var seen = s_0.ob_1.rp_1;
      this.nl_1(dt);
      if (this.ol_1 === s_0) {
        s_0.ob_1.g14(seen);
      } else
        s_0.ob_1.rp_1 = 0;
    }
    this.rl_1.my(dt);
    this.qo_1 = false;
    // Inline function 'kotlin.math.exp' call
    var x_0 = -dt * 5.0;
    var e = 1 - Math.exp(x_0);
    if (!this.ro_1) {
      this.oo_1 = this.oo_1 + (this.mo_1 - this.oo_1) * e;
      this.vo_1 = this.vo_1 + (this.wo_1 - this.vo_1) * e;
      this.no_1 = this.no_1 + (this.ko_1 - this.no_1) * e;
      this.po_1 = this.po_1 + (this.lo_1 - this.po_1) * e;
      var tmp_3 = this;
      var tmp_4;
      if (this.hm_1) {
        // Inline function 'kotlin.math.sin' call
        var x_1 = this.zl_1 * 0.22;
        tmp_4 = 0.16 * Math.sin(x_1);
      } else {
        tmp_4 = this.to_1 * (1 - e);
      }
      tmp_3.to_1 = tmp_4;
    }
    var now = this.ol_1;
    var _iterator__ex2g4s = every(this).f();
    while (_iterator__ex2g4s.g()) {
      var b = _iterator__ex2g4s.h();
      b.ry_1 = 0;
    }
    this.ln_1.ty(0.0, 0.0, 0.0, 0.0);
    var k = this.rl_1.tx_1;
    var tmp_5 = this.oo_1;
    var tmp_6 = this.no_1;
    var tmp_7 = this.po_1;
    // Inline function 'kotlin.math.sin' call
    var x_2 = this.zl_1 * 71.0;
    var tmp_8 = k * Math.sin(x_2);
    // Inline function 'kotlin.math.cos' call
    var x_3 = this.zl_1 * 57.0;
    var tmp$ret$7 = Math.cos(x_3);
    place(this, tmp_5, tmp_6, tmp_7, tmp_8, k * tmp$ret$7);
    if (!(now == null) && this.im_1 < 0) {
      fill_1(this, now, dt);
    }
    var _iterator__ex2g4s_0 = this.jm_1.f();
    while (_iterator__ex2g4s_0.g()) {
      var t = _iterator__ex2g4s_0.h();
      var c = t.b14_1 < 0 ? 16777215 : t.b14_1 > 16777215 ? t.b14_1 & 16777215 : get_PAINT()[t.b14_1];
      extra(this, t.t13_1).ty(t.u13_1, t.v13_1, t.w13_1, t.x13_1, t.y13_1, t.z13_1, t.a14_1, 0.0, red(c), green(c), blue(c));
    }
    send(this);
    draw_0(this, now);
    var tmp_9 = this;
    var tmp_10 = this.cp_1;
    // Inline function 'kotlin.Long.div' call
    var this_0 = _Duration___get_inWholeMicroseconds__impl__8oe8vv(ValueTimeMark__elapsedNow_impl_eonqvs(mark));
    tmp_9.cp_1 = tmp_10 + toNumber(this_0) / 1000.0;
  };
  protoOf(Scene).np = function (x, y, z) {
    var tmp0_elvis_lhs = this.ol_1;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var s = tmp;
    if (s.e11(x, y, z, this.fp_1)) {
      var tmp_0 = this;
      var tmp0 = this.fp_1[0];
      // Inline function 'kotlin.math.atan2' call
      var x_0 = -this.fp_1[2];
      tmp_0.bo_1 = Math.atan2(tmp0, x_0);
      var tmp_1 = this;
      var tmp0_0 = this.fp_1[1];
      // Inline function 'kotlin.math.sqrt' call
      var x_1 = this.fp_1[0] * this.fp_1[0] + this.fp_1[2] * this.fp_1[2];
      // Inline function 'kotlin.math.atan2' call
      var x_2 = Math.sqrt(x_1);
      tmp_1.co_1 = Math.atan2(tmp0_0, x_2);
    }
  };
  protoOf(Scene).h14 = function (list, x, y, d, degrees, around, back) {
    this.jm_1.o2();
    // Inline function 'kotlin.collections.plusAssign' call
    var this_0 = this.jm_1;
    addAll(this_0, list);
    this.im_1 = back;
    this.ro_1 = true;
    this.vo_1 = 0.0;
    this.so_1 = degrees * 0.017453292;
    this.to_1 = around * 0.017453292;
    this.oo_1 = x;
    this.no_1 = y;
    this.po_1 = d;
    var _iterator__ex2g4s = list.f();
    while (_iterator__ex2g4s.g()) {
      var t = _iterator__ex2g4s.h();
      extra(this, t.t13_1);
    }
  };
  protoOf(Scene).i14 = function (x, y, d, degrees, around, view) {
    this.ro_1 = true;
    this.vo_1 = 0.0;
    this.so_1 = degrees * 0.017453292;
    this.to_1 = around * 0.017453292;
    this.oo_1 = x;
    this.no_1 = y;
    this.po_1 = d;
    this.uo_1 = view;
  };
  protoOf(Scene).xz = function () {
    this.ro_1 = false;
    this.im_1 = -1;
    this.jm_1.o2();
    this.so_1 = 0.25307274;
    this.uo_1 = 30.0;
    this.to_1 = 0.0;
    this.qo_1 = true;
    aim_0(this);
  };
  function Thing(mesh, x, y, z, yaw, scale, pitch, roll, color) {
    this.t13_1 = mesh;
    this.u13_1 = x;
    this.v13_1 = y;
    this.w13_1 = z;
    this.x13_1 = yaw;
    this.y13_1 = scale;
    this.z13_1 = pitch;
    this.a14_1 = roll;
    this.b14_1 = color;
  }
  var static_init_called_6;
  function static_init_6() {
    if (static_init_called_6)
      return Unit_instance;
    static_init_called_6 = true;
    Kind_MODEL_instance = new Kind('MODEL', 0);
    Kind_BLOCK_instance = new Kind('BLOCK', 1);
    Kind_FRIEND_instance = new Kind('FRIEND', 2);
  }
  var Kind_MODEL_instance;
  var Kind_BLOCK_instance;
  var Kind_FRIEND_instance;
  function values_1() {
    static_init_6();
    return [Kind_MODEL_getInstance(), Kind_BLOCK_getInstance(), Kind_FRIEND_getInstance()];
  }
  function get_entries_1() {
    static_init_6();
    if ($ENTRIES_1 == null)
      $ENTRIES_1 = enumEntries(values_1());
    return $ENTRIES_1;
  }
  var $ENTRIES_1;
  function Kind(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function place_0($this, k) {
    return k.equals(Kind_MODEL_getInstance()) ? '\nvoid turn(inout vec3 p, inout vec3 n){\n  float c=cos(i1.y), s=sin(i1.y); p=vec3(p.x, p.y*c+p.z*s, p.z*c-p.y*s); n=vec3(n.x, n.y*c+n.z*s, n.z*c-n.y*s);\n  c=cos(i1.z); s=sin(i1.z); p=vec3(p.x*c-p.y*s, p.x*s+p.y*c, p.z); n=vec3(n.x*c-n.y*s, n.x*s+n.y*c, n.z);\n  p*=vec3(1.-i1.w*.5, 1.+i1.w, 1.-i1.w*.5)*i1.x;\n  c=cos(i0.w); s=sin(i0.w); p=vec3(p.x*c-p.z*s, p.y, p.x*s+p.z*c); n=vec3(n.x*c-n.z*s, n.y, n.x*s+n.z*c);\n  p+=i0.xyz;\n}\n' : k.equals(Kind_BLOCK_getInstance()) ? '\nvec3 rot(vec4 q, vec3 v){ return v+2.*cross(q.xyz, cross(q.xyz,v)+q.w*v); }\nvoid turn(inout vec3 p, inout vec3 n){ p=rot(i1,p*i0.w)+i0.xyz; n=rot(i1,n); }\n' : '\nvec3 rot(vec4 q, vec3 v){ return v+2.*cross(q.xyz, cross(q.xyz,v)+q.w*v); }\nvoid turn(inout vec3 p, inout vec3 n){ p=rot(i1,p*i0.w)+i0.xyz; n=rot(i1,n); }\n\nvoid limbs(inout vec3 p, inout vec3 n){\n  float limb=floor(aMat.y*255.+.5), ph=i3.x, walk=i3.y, rest=max(0.,1.-walk), sit=i3.z, cheer=abs(i3.w), a=0., w=sin(ph)*walk; vec3 o=vec3(0.);\n  if(limb==1.||limb==2.){ o=vec3(limb==1.?-.115:.115,.26,0.); a=(limb==1.?w:-w)*.85+1.4*sit; }\n  else if(limb==3.||limb==4.){ float k=limb==3.?-1.:1.; o=vec3(k*.255,.56,0.); a=k*w*.8+.55*sit*(1.-cheer)+cheer*(2.85+.25*sin(ph*1.7+k)); }\n  else if(limb==5.){ o=vec3(0.,.62,0.); a=(.1+.05*sin(ph*.5))*rest-.12*walk+.2*cheer*(1.-sit); }\n  if(a!=0.){ float c=cos(a), s=sin(a); p-=o; p=vec3(p.x, p.y*c-p.z*s, p.y*s+p.z*c)+o; n=vec3(n.x, n.y*c-n.z*s, n.y*s+n.z*c); }\n  float breathe=.018*sin(ph*.8)*rest; p.y*=1.+breathe; p.x*=1.-breathe; p.y+=abs(cos(ph))*.075*walk; p.x+=walk*sin(ph)*.05*p.y;\n}\n';
  }
  function Kind_MODEL_getInstance() {
    static_init_6();
    return Kind_MODEL_instance;
  }
  function Kind_BLOCK_getInstance() {
    static_init_6();
    return Kind_BLOCK_instance;
  }
  function Kind_FRIEND_getInstance() {
    static_init_6();
    return Kind_FRIEND_instance;
  }
  function Shaders() {
    this.q12_1 = '#version 300 es\n';
    this.r12_1 = '\nlayout(location=0) in vec3 aPos; layout(location=1) in vec4 aNor; layout(location=2) in vec4 aCol; layout(location=3) in vec4 aMat;\nlayout(location=4) in vec4 i0; layout(location=5) in vec4 i1; layout(location=6) in vec4 i2; layout(location=7) in vec4 i3;\nuniform mat4 uVP; uniform mat4 uSunVP;\n';
    this.s12_1 = '\nvoid turn(inout vec3 p, inout vec3 n){\n  float c=cos(i1.y), s=sin(i1.y); p=vec3(p.x, p.y*c+p.z*s, p.z*c-p.y*s); n=vec3(n.x, n.y*c+n.z*s, n.z*c-n.y*s);\n  c=cos(i1.z); s=sin(i1.z); p=vec3(p.x*c-p.y*s, p.x*s+p.y*c, p.z); n=vec3(n.x*c-n.y*s, n.x*s+n.y*c, n.z);\n  p*=vec3(1.-i1.w*.5, 1.+i1.w, 1.-i1.w*.5)*i1.x;\n  c=cos(i0.w); s=sin(i0.w); p=vec3(p.x*c-p.z*s, p.y, p.x*s+p.z*c); n=vec3(n.x*c-n.z*s, n.y, n.x*s+n.z*c);\n  p+=i0.xyz;\n}\n';
    this.t12_1 = '\nvec3 rot(vec4 q, vec3 v){ return v+2.*cross(q.xyz, cross(q.xyz,v)+q.w*v); }\nvoid turn(inout vec3 p, inout vec3 n){ p=rot(i1,p*i0.w)+i0.xyz; n=rot(i1,n); }\n';
    this.u12_1 = '\nvoid limbs(inout vec3 p, inout vec3 n){\n  float limb=floor(aMat.y*255.+.5), ph=i3.x, walk=i3.y, rest=max(0.,1.-walk), sit=i3.z, cheer=abs(i3.w), a=0., w=sin(ph)*walk; vec3 o=vec3(0.);\n  if(limb==1.||limb==2.){ o=vec3(limb==1.?-.115:.115,.26,0.); a=(limb==1.?w:-w)*.85+1.4*sit; }\n  else if(limb==3.||limb==4.){ float k=limb==3.?-1.:1.; o=vec3(k*.255,.56,0.); a=k*w*.8+.55*sit*(1.-cheer)+cheer*(2.85+.25*sin(ph*1.7+k)); }\n  else if(limb==5.){ o=vec3(0.,.62,0.); a=(.1+.05*sin(ph*.5))*rest-.12*walk+.2*cheer*(1.-sit); }\n  if(a!=0.){ float c=cos(a), s=sin(a); p-=o; p=vec3(p.x, p.y*c-p.z*s, p.y*s+p.z*c)+o; n=vec3(n.x, n.y*c-n.z*s, n.y*s+n.z*c); }\n  float breathe=.018*sin(ph*.8)*rest; p.y*=1.+breathe; p.x*=1.-breathe; p.y+=abs(cos(ph))*.075*walk; p.x+=walk*sin(ph)*.05*p.y;\n}\n';
    this.v12_1 = '#version 300 es\nprecision mediump float; void main(){}';
    this.w12_1 = '\nuniform highp sampler2DShadow uShadow; uniform vec4 uTexel;\nfloat sun(vec3 s){\n  if(s.x<0.||s.y<0.||s.x>1.||s.y>1.||s.z>1.) return 1.;\n  float z=s.z-uTexel.z; vec2 t=uTexel.xy*.9;\n  return (texture(uShadow,vec3(s.xy+vec2(-t.x,-.4*t.y),z))+texture(uShadow,vec3(s.xy+vec2(.4*t.x,-t.y),z))+texture(uShadow,vec3(s.xy+vec2(t.x,.4*t.y),z))+texture(uShadow,vec3(s.xy+vec2(-.4*t.x,t.y),z)))*.25;\n}\n';
    this.x12_1 = '\nin vec3 vN; in vec3 vC; in vec3 vW; in vec4 vM; in vec3 vS; out vec4 o;\nuniform vec3 uEye, uL, uSunC, uSky, uEarth, uFog; uniform float uHaze;\nvec3 light(vec3 base, vec3 N, vec3 V, float ao, float gloss, float glow){\n  float nl=dot(N,uL); float sh=nl>0.?sun(vS+vec3(0.,0.,-.0012*(1.-nl))):1.; float d=clamp(nl*.88+.12,0.,1.)*sh;\n  vec3 amb=mix(uEarth,uSky,N.y*.5+.5)*(ao*.85+.15*ao*ao); vec3 c=base*(amb+uSunC*d*mix(1.,ao,.35));\n  vec3 H=normalize(uL+V); float sp=pow(max(dot(N,H),0.),mix(10.,120.,gloss)); c+=uSunC*sp*gloss*gloss*.5*sh;\n  float f=pow(1.-max(dot(N,V),0.),3.); c+=uSky*f*(.05+.3*gloss)*ao;\n  vec3 R=reflect(-V,N); float g=gloss*gloss*ao; c+=g*(uSky*.16*smoothstep(-.1,.9,R.y)+uSunC*.36*smoothstep(.09,.03,abs(dot(R.xz,vec2(.83,.56))-.34))*step(.1,R.y));\n  return c+base*glow*.9;\n}\nvec3 done(vec3 c){ float d=length(uEye-vW); c=mix(c,uFog*uFog,clamp((d-uHaze)/110.,0.,.80)); return sqrt(c/(1.+max(c-.75,0.)*.55)); }\n';
    this.y12_1 = '#version 300 es\nprecision highp float;\n\nuniform highp sampler2DShadow uShadow; uniform vec4 uTexel;\nfloat sun(vec3 s){\n  if(s.x<0.||s.y<0.||s.x>1.||s.y>1.||s.z>1.) return 1.;\n  float z=s.z-uTexel.z; vec2 t=uTexel.xy*.9;\n  return (texture(uShadow,vec3(s.xy+vec2(-t.x,-.4*t.y),z))+texture(uShadow,vec3(s.xy+vec2(.4*t.x,-t.y),z))+texture(uShadow,vec3(s.xy+vec2(t.x,.4*t.y),z))+texture(uShadow,vec3(s.xy+vec2(-.4*t.x,t.y),z)))*.25;\n}\n\nin vec3 vN; in vec3 vC; in vec3 vW; in vec4 vM; in vec3 vS; out vec4 o;\nuniform vec3 uEye, uL, uSunC, uSky, uEarth, uFog; uniform float uHaze;\nvec3 light(vec3 base, vec3 N, vec3 V, float ao, float gloss, float glow){\n  float nl=dot(N,uL); float sh=nl>0.?sun(vS+vec3(0.,0.,-.0012*(1.-nl))):1.; float d=clamp(nl*.88+.12,0.,1.)*sh;\n  vec3 amb=mix(uEarth,uSky,N.y*.5+.5)*(ao*.85+.15*ao*ao); vec3 c=base*(amb+uSunC*d*mix(1.,ao,.35));\n  vec3 H=normalize(uL+V); float sp=pow(max(dot(N,H),0.),mix(10.,120.,gloss)); c+=uSunC*sp*gloss*gloss*.5*sh;\n  float f=pow(1.-max(dot(N,V),0.),3.); c+=uSky*f*(.05+.3*gloss)*ao;\n  vec3 R=reflect(-V,N); float g=gloss*gloss*ao; c+=g*(uSky*.16*smoothstep(-.1,.9,R.y)+uSunC*.36*smoothstep(.09,.03,abs(dot(R.xz,vec2(.83,.56))-.34))*step(.1,R.y));\n  return c+base*glow*.9;\n}\nvec3 done(vec3 c){ float d=length(uEye-vW); c=mix(c,uFog*uFog,clamp((d-uHaze)/110.,0.,.80)); return sqrt(c/(1.+max(c-.75,0.)*.55)); }\n\nin vec4 vU; flat in vec4 vI; uniform float uTime; uniform vec3 uRim;\nfloat h1(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }\nfloat noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h1(i),h1(i+vec2(1.,0.)),f.x),mix(h1(i+vec2(0.,1.)),h1(i+vec2(1.,1.)),f.x),f.y); }\nfloat bar(vec2 p, vec2 c, vec2 h){ vec2 q=abs(p-c)-h; return max(q.x,q.y); }\nfloat ltr(vec2 p, float n){ float t=min(bar(p,vec2(0.,.4),vec2(.36,.1)),bar(p,vec2(0.),vec2(.1,.5))); float m=min(min(bar(p,vec2(-.26,0.),vec2(.1,.5)),bar(p,vec2(.26,0.),vec2(.1,.5))),max(abs(p.x*.9+p.y*.55)-.1,abs(p.y)-.5)); return n>.5?m:t; }\nfloat sign_(vec2 p, float k){ float r=length(p), x=abs(p.x), y=abs(p.y);\n  if(k<.5) return r-.5; if(k<1.5) return max(x,y)-.42; if(k<2.5) return max(x*.87+p.y*.5,-p.y)-.3; if(k<3.5) return min(max(x-.14,y-.5),max(y-.14,x-.5)); if(k<4.5) return abs(r-.38)-.12; if(k<5.5) return x+y-.56; if(k<6.5) return min(length(vec2(x-.24,p.y-.14))-.25,max(x*.75+abs(p.y+.1)*.6-.32,p.y-.16)); if(k<7.5) return max(abs(y-.28)-.13,x-.48); if(k<8.5) return max(abs(x-.28)-.13,y-.48); return max(r-.5,-(length(p-vec2(.24,.1))-.42)); }\nvoid main(){\n  vec2 U=vU.xy, S=vU.zw, q=U*S, m=min(q,S-q); float d=min(m.x,m.y), k=vI.x, side=vI.w, w=fwidth(q.x)+fwidth(q.y), gloss=.35, ao=vM.x, glow=vM.z; vec3 t=vC, c=t; vec3 N=normalize(vN);\n  if(side>1.5){ q=(U-.5)*S.x; d=S.x*.5-length(q); }\n  if(k<.5){                                                                                    // crate\n    float b=floor(U.x*3.), s=abs(fract(U.x*3.)-.5); c=mix(vec3(.80,.56,.34),t,.80)*(.93+.07*h1(vec2(b,vI.y))); c*=.955+.09*noise(vec2(q.x*22.,q.y*2.4+b*7.)); c*=1.-.32*smoothstep(.5-1.2*w*3./S.x,.5,s);\n    float f=smoothstep(.085+w,.085-w,d); vec3 r=mix(vec3(.86,.62,.38),t,.80)*(1.07+.05*noise(q*vec2(9.,30.))); c=mix(c,r,f); c*=1.-.30*smoothstep(.02+w,0.,abs(d-.092)); vec2 e=abs(q-S*.5)-(S*.5-.045); c*=1.-.45*smoothstep(.018+w,.018-w,length(e)); gloss=.3; }\n  else if(k<1.5){ bool lengthwise=S.x>S.y; vec2 g=lengthwise?q:q.yx; c=mix(vec3(.84,.62,.40),t,.55); c*=.92+.16*noise(vec2(g.x*2.2+vI.y*9.,g.y*26.)); c*=1.-.10*smoothstep(.5,1.,sin(g.y*46.+noise(vec2(g.x*2.,vI.y))*5.)); vec2 e=vec2(min(g.x,max(S.x,S.y)-g.x)-.10,g.y-min(S.x,S.y)*.5); c*=1.-.5*smoothstep(.022+w,.022-w,length(e)); gloss=.22; }\n  else if(k<2.5){                                                                              // tin\n    if(side<1.5){ float v=U.y; vec3 z=vec3(.86,.89,.95); float n=max(3.,floor(S.x/.42+.5)); vec2 p=vec2((fract(U.x*n)-.5)*S.x/n,(v-.5)*S.y); float wide=min(.17,S.y*.2); float band=smoothstep(w,-w,abs(p.y)-wide); c=mix(t,vec3(1.),band*.94); c=mix(c,t*.94,smoothstep(w,-w,length(p)-wide*.62)); c=mix(c,z,smoothstep(w,-w,min(v,1.-v)*S.y-.055)); c*=1.-.35*smoothstep(.012+w,0.,abs(min(v,1.-v)*S.y-.06)); gloss=.82; }\n    else { c=vec3(.88,.91,.96); c*=1.-.28*smoothstep(.016+w,0.,abs(d-.07)); c=mix(c,t,.0); gloss=.8; } }\n  else if(k<3.5){ vec2 g=side>.5&&side<1.5?q*vec2(1.,1.):q; float a=noise(g*3.+vI.y*17.), b=noise(g*11.+vI.y*5.); c=mix(vec3(.60,.62,.70),t,.10)*(.80+.26*a+.16*b); float v=abs(noise(g*2.3+vI.y*31.)-.5); c*=1.-.34*smoothstep(.035,.0,v)*step(.5,b); c*=1.+.12*smoothstep(.07,.0,d); gloss=.12; }\n  else if(k<6.5&&k>5.5){                                                                       // dynamite\n    c=vec3(.93,.16,.17)*(.95+.07*h1(vec2(floor(q.x*9.),vI.y))); if(side<1.5){ c*=1.-.25*smoothstep(.035+w,0.,abs(fract(q.x*6.)-.5)/6.); float y=(U.y-.5)*S.y; float b=smoothstep(w,-w,abs(y)-S.y*.25); vec2 p=vec2((U.x-.5)*S.x,y)/(S.y*.34); vec2 a=vec2(mod(p.x+1.42,.95)-.475,p.y); float i=floor((p.x+1.42)/.95); float l=(i>=0.&&i<=2.)?ltr(a,i==1.?1.:0.):1.; c=mix(c,vec3(1.,.95,.84),b); c=mix(c,vec3(.17,.13,.2),b*smoothstep(w*2.4,-w*2.4,l)); }\n    c*=1.+.12*smoothstep(.05,.0,d); gloss=.4; glow+=.10+.10*sin(uTime*5.); }\n  else if(k<7.5&&k>6.5){ c=mix(vec3(.42,.48,.62),t,.10)*(.95+.08*noise(q*vec2(40.,3.))); c*=1.-.3*smoothstep(.015+w,0.,abs(d-.10)); if(side<.5){ vec2 e=abs(q-S*.5)-(S*.5-.055); float r=length(e); c=mix(c,vec3(.80,.85,.95),smoothstep(.026+w,.026-w,r)); } gloss=.92; }\n  else if(k<8.5&&k>7.5){                                                                       // colour cube\n    c=t*(.90+.16*U.y); float in_=smoothstep(.055+w,.055-w,d); c=mix(c,min(t*1.10+.07,vec3(1.)),in_); c*=1.-.10*smoothstep(.014+w,0.,abs(d-.062)); if(vI.z>=0.&&side<.5){ vec2 p=(q-S*.5)/(min(S.x,S.y)*.62); float s=sign_(p,vI.z); c=mix(c,dot(t,vec3(.3,.6,.1))>.72?t*.55:vec3(1.),.72*smoothstep(w*2.,-w*2.,s)); } gloss=.85; }\n  else if(k<20.5&&k>19.5){                                                                     // plate\n    if(side>1.5||(side<.5&&abs(N.y)>.7)){ c=t*(.95+.06*noise(q*5.)); vec2 g=abs(fract(q/.62+.5)-.5)*.62; c*=1.-.10*smoothstep(.014+w,0.,min(g.x,g.y)); c=mix(c,vC*vec3(1.05),0.); c*=1.-.22*smoothstep(.016+w,0.,abs(d-.13)); c=mix(c,min(t*1.08,vec3(1.)),smoothstep(.13+w,.13-w,d)); }\n    else { float v=U.y; c=mix(t*.92,uRim,smoothstep(w/S.y,-w/S.y,abs(v-.5)-.26)); } gloss=.3; }\n  else if(k<21.5&&k>20.5){ float v=fract(q.y*1.25); c=t*(.93+.1*noise(vec2(q.x*8.,q.y*2.))); c*=1.-.25*smoothstep(.03,.0,abs(v-.5)-.0); gloss=.15; }\n  else if(k<30.5&&k>29.5){ gloss=.9; c=t; }                                                    // ball\n  else if(k<31.5&&k>30.5){ float a=fract(U.x*3.+U.y*.6+uTime*.25)*6.; c=clamp(vec3(abs(a-3.)-1.,2.-abs(a-2.),2.-abs(a-4.)),0.,1.)*.8+.2; gloss=.95; glow+=.25; }\n  if(k>3.5&&k<5.5){                                                                            // glass and ice: seen through\n    vec3 V=normalize(uEye-vW); float f=pow(1.-max(dot(N,V),0.),2.2); bool ice=k>4.5; vec3 b=ice?vec3(.72,.90,1.):mix(vec3(.62,.88,.98),t,.45); float rim=smoothstep(.09,.0,d); float st=smoothstep(.06+w,.06-w,abs(fract((q.x+q.y)*.9+.25*vI.y)-.32)*1.1)+.7*smoothstep(.03+w,.03-w,abs(fract((q.x+q.y)*.9+.25*vI.y)-.47)*1.1);\n    vec3 e=light(b*b,N,V,1.,.95,.0); if(ice){ float a=abs(noise(q*4.+vI.y*13.)-.5); e+=.35*smoothstep(.05,.0,a); } e+=.22*st*uSunC; float al=ice?.72+.2*rim+.2*f:.30+.42*rim+.45*f+.16*st; o=vec4(done(e+rim*.16),clamp(al,0.,.95)); return; }\n  c=light(c*c,N,normalize(uEye-vW),ao,gloss,glow); o=vec4(done(c),1.);\n}\n';
    this.z12_1 = '#version 300 es\nlayout(location=0) in vec2 aQ; out vec2 vP; void main(){ vP=aQ; gl_Position=vec4(aQ,.9999,1.); }';
    this.a13_1 = '#version 300 es\nprecision highp float; in vec2 vP; out vec4 o; uniform vec3 uTop, uFar, uSunC; uniform vec4 uH; uniform float uNight, uTime, uSun;                 // uSun: 0 for a sky without sun and moon\nfloat h1(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }\nvoid main(){ float y=(vP.y-uH.x)*uH.y; vec3 c=mix(uFar*uFar,uTop*uTop,1.-exp(-max(y,0.)*3.2)); vec2 s=vec2((vP.x-uH.z)*uH.w,vP.y-uH.x-.26/uH.y)*uH.y; float r=length(s), disc=smoothstep(.092,.084,r)*uSun;\n  c+=uSunC*(.55*exp(-r*r*34.)+.22*exp(-r*3.2))*(1.-.55*uNight)*smoothstep(.0,.2,y)*(.3+.7*uSun); c=mix(c,vec3(1.,.98,.92),disc*(uNight>.5?1.:.9));\n  if(uNight>.5){ vec2 g=vec2(vP.x*uH.w,vP.y)*uH.y*22.; vec2 i=floor(g), f=fract(g)-.5; float a=h1(i); vec2 e=vec2(h1(i+3.1),h1(i+7.7))*.7-.35; c+=step(.82,a)*smoothstep(.09,.0,length(f-e))*(.5+.5*sin(uTime*(1.+a*3.)+a*40.))*smoothstep(.0,.3*uSun+.03,y)*(1.-disc); }\n  o=vec4(sqrt(c),1.); }\n';
    this.b13_1 = '#version 300 es\nlayout(location=0) in vec3 aPos; uniform mat4 uVP, uSunVP; out vec3 vW; out vec3 vS; void main(){ vW=aPos; vec4 s=uSunVP*vec4(aPos,1.); vS=s.xyz*.5+.5; gl_Position=uVP*vec4(aPos,1.); }';
    this.c13_1 = '#version 300 es\nprecision highp float;\n\nuniform highp sampler2DShadow uShadow; uniform vec4 uTexel;\nfloat sun(vec3 s){\n  if(s.x<0.||s.y<0.||s.x>1.||s.y>1.||s.z>1.) return 1.;\n  float z=s.z-uTexel.z; vec2 t=uTexel.xy*.9;\n  return (texture(uShadow,vec3(s.xy+vec2(-t.x,-.4*t.y),z))+texture(uShadow,vec3(s.xy+vec2(.4*t.x,-t.y),z))+texture(uShadow,vec3(s.xy+vec2(t.x,.4*t.y),z))+texture(uShadow,vec3(s.xy+vec2(-.4*t.x,t.y),z)))*.25;\n}\n\nin vec3 vW; in vec3 vS; out vec4 o; uniform vec3 uEye, uSea, uDeep, uFar, uFoam, uSunC; uniform float uTime; uniform vec4 uRing0,uRing1,uRing2,uRing3,uRing4,uRing5,uRing6;\nfloat wave(vec2 p){ float t=uTime*.5; p+=vec2(sin(p.y*1.3+t),cos(p.x*1.1-t*.8))*.42; vec2 q=p*1.05; float a=sin(q.x+t)+sin(q.y*1.2-t*.7)+sin((q.x+q.y)*.8+t*.6)+sin(length(q*.6)-t); return a*.25; }\nfloat ring(vec4 r, vec2 p){ if(r.z<=0.) return 0.; float d=length(p-r.xy)-r.z, a=atan(p.y-r.y,p.x-r.x), n=.09*sin(a*5.+uTime*.9)+.05*sin(a*9.-uTime*1.3); float f=smoothstep(.20,.12,abs(d-.12+n)); float e=fract(uTime*.22+r.w); return max(f,(1.-e)*.75*smoothstep(.09,.03,abs(d+n-.2-e*1.1))); }\nvoid main(){ vec2 p=vW.xz; float d=length(uEye-vW); float far=smoothstep(22.,78.,d); vec3 c=mix(uSea*uSea,uDeep*uDeep,smoothstep(16.,52.,d)); float v=wave(p*1.15), v2=wave(p.yx*.62+7.); c*=.94+.12*v2; float w=clamp(d*.0045,.03,.3); float l=smoothstep(.10+w,.02,abs(v-.12))*(1.-far); c=mix(c,uFoam,l*.34); float g=smoothstep(.82,.95,v2*.5+v*.62+.18)*(1.-far); c+=g*.25*uSunC;\n  float f=max(max(max(ring(uRing0,p),ring(uRing1,p)),max(ring(uRing2,p),ring(uRing3,p))),max(max(ring(uRing4,p),ring(uRing5,p)),ring(uRing6,p))); float s=sun(vS); c*=mix(.62,1.,s); c=mix(c,uFoam,f*.85*mix(.75,1.,s)); c=mix(c,uFar*uFar,smoothstep(45.,150.,d)); o=vec4(sqrt(c),mix(.86,1.,clamp(d*.03-.4,0.,1.))); }\n';
    this.d13_1 = '#version 300 es\n\nlayout(location=0) in vec2 aQ; layout(location=4) in vec4 i0; layout(location=5) in vec4 i1; uniform mat4 uVP; out vec2 vP; flat out vec3 vH;\nvoid main(){ vec2 h=i1.xy+.3; vP=aQ*h; vH=i1.xyz; float c=cos(i0.w), s=sin(i0.w); vec2 q=vec2(vP.x*c-vP.y*s, vP.x*s+vP.y*c); gl_Position=uVP*vec4(i0.x+q.x, i0.y+.012, i0.z+q.y, 1.); }\n';
    this.e13_1 = '#version 300 es\nprecision mediump float; in vec2 vP; flat in vec3 vH; out vec4 o;\nvoid main(){ vec2 q=abs(vP)-vH.xy+.1; float d=length(max(q,0.))+min(max(q.x,q.y),0.)-.1; float a=1.-smoothstep(-.12,.28,d); o=vec4(.05,.06,.16,a*a*vH.z); }\n';
    this.f13_1 = '#version 300 es\n\nlayout(location=0) in vec2 aQ; layout(location=4) in vec4 i0; layout(location=5) in vec4 i1; layout(location=6) in vec4 i2; uniform mat4 uVP; uniform vec3 uRight, uUp; out vec2 vP; out vec4 vC; flat out vec3 vK;\nvoid main(){ float c=cos(i2.x), s=sin(i2.x); vec2 q=aQ; vP=q; if(i2.y==2.) q.y*=cos(i2.w); if(i2.y==7.) q.x*=.3+.7*abs(cos(i2.w)); if(i2.y==9.) q.y*=.62; q=vec2(q.x*c-q.y*s,q.x*s+q.y*c)*i0.w; vC=i1; vK=vec3(i2.y,i2.z,i2.w); vec3 r=uRight, u=uUp; if(i2.y==4.||i2.y==6.){ r=vec3(1.,0.,0.); u=vec3(0.,0.,-1.); } gl_Position=uVP*vec4(i0.xyz+r*q.x+u*q.y,1.); }\n';
    this.g13_1 = '#version 300 es\nprecision highp float; in vec2 vP; in vec4 vC; flat in vec3 vK; out vec4 o; uniform vec3 uLv;\nfloat star(vec2 p){ p.x=abs(p.x); const vec2 a=vec2(.809,-.588), b=vec2(-.809,-.588); p-=2.*max(dot(a,p),0.)*a; p-=2.*max(dot(b,p),0.)*b; p.x=abs(p.x); p.y-=.92; vec2 ba=vec2(.5878*.42,-.92+.42*.8090); float t=clamp(dot(p,ba)/dot(ba,ba),0.,1.); return length(p-ba*t)*sign(p.y*ba.x-p.x*ba.y); }\nvoid main(){ float r=length(vP), k=vK.x; vec3 c=vC.rgb; float a=0.;\n  if(k>10.5){ float g=max(0.,1.-r), d=r*2.6, w=fwidth(d); vec2 q=vP*2.6; float m=smoothstep(1.,1.-w*1.5,d), t=1.; if(vK.z>.5){ t=smoothstep(.86-w,.86+w,length(q+vec2(.40,-.26))); } else { c*=1.-.07*smoothstep(.30,.22,length(q-vec2(.35,.30)))-.06*smoothstep(.22,.15,length(q+vec2(.40,.05)))-.05*smoothstep(.17,.11,length(q+vec2(-.12,.52))); } c=mix(vC.rgb,c,m); a=max(m*t,.42*g*g); }\n  else if(k<.5||k>8.5){ if(r>1.) discard; float w=.035*sin(vP.x*5.+vK.z*5.)*sin(vP.y*4.+vK.z*9.); float z=sqrt(max(1.-r*r,0.)); vec3 n=vec3(vP,z); float l=dot(n,uLv)*.5+.5; c=mix(c*vec3(.80,.85,.95),c,smoothstep(.15,.8,l)); a=smoothstep(1.,k>8.5?.62:.70,r+w+max(vK.y-.45,0.)*.9); }\n  else if(k<1.5){ float d=star(vP); float w=fwidth(d)*1.2; a=smoothstep(w,-w,d); c+=.35*smoothstep(-.1,-.4,d); }\n  else if(k<2.5){ vec2 q=abs(vP)-vec2(.62,.95); a=step(max(q.x,q.y),0.); c*=.8+.35*abs(cos(vK.z)); }\n  else if(k<3.5){ float g=max(0.,1.-r); a=g*g*1.6+pow(max(0.,1.-abs(vP.x)*9.),2.)*max(0.,1.-abs(vP.y))+pow(max(0.,1.-abs(vP.y)*9.),2.)*max(0.,1.-abs(vP.x)); a=min(a,1.); }\n  else if(k<4.5){ float t=abs(r-.82); a=smoothstep(.17,.05,t); }\n  else if(k<6.5){ float g=max(0.,1.-r); a=k<5.5?min(1.,g*g*2.4):g*g*(3.-2.*g); }\n  else if(k<7.5){ vec2 q=abs(vP); float d=length(q+vec2(.68,0.))-1.21; a=smoothstep(.05,-.05,d); c*=.86+.2*smoothstep(.02,.09,q.x); }\n  else { float w=fwidth(r)*1.5; a=smoothstep(1.,1.-w,r); c=mix(c*.55,c,smoothstep(.80+w,.80-w,r)); }\n  a*=vC.a; if(a<.004) discard; o=vec4(c,a); }\n';
    this.h13_1 = '#version 300 es\n\nlayout(location=0) in vec2 aQ; layout(location=4) in vec4 i0; layout(location=5) in vec4 i1; layout(location=6) in vec4 i2; layout(location=7) in vec4 i3; uniform mat4 uVP; uniform vec3 uRight, uUp; out vec2 vT; out vec4 vC;\nvoid main(){ vec3 r=uRight,u=uUp; if(i0.w>.5){ r=vec3(1.,0.,0.); u=vec3(0.,0.,-1.); } vT=mix(i2.xy,i2.zw,vec2(aQ.x*.5+.5,.5-aQ.y*.5)); vC=i3; gl_Position=uVP*vec4(i0.xyz+r*(i1.x+aQ.x*i1.z)+u*(i1.y+aQ.y*i1.w),1.); }\n';
    this.i13_1 = '#version 300 es\nprecision mediump float; in vec2 vT; in vec4 vC; uniform sampler2D uTex; out vec4 o; void main(){ vec4 t=texture(uTex,vT); o=t*vec4(vC.rgb*vC.a,vC.a); if(o.a<.004) discard; }';
  }
  protoOf(Shaders).j13 = function (k) {
    return '#version 300 es\n\nlayout(location=0) in vec3 aPos; layout(location=1) in vec4 aNor; layout(location=2) in vec4 aCol; layout(location=3) in vec4 aMat;\nlayout(location=4) in vec4 i0; layout(location=5) in vec4 i1; layout(location=6) in vec4 i2; layout(location=7) in vec4 i3;\nuniform mat4 uVP; uniform mat4 uSunVP;\n' + place_0(this, k) + ('\nout vec3 vN; out vec3 vC; out vec3 vW; out vec4 vM; out vec3 vS; ' + (k.equals(Kind_BLOCK_getInstance()) ? 'out vec4 vU; flat out vec4 vI;' : '') + '\nvoid main(){ vec3 p=aPos, n=aNor.xyz; ' + (k.equals(Kind_FRIEND_getInstance()) ? 'limbs(p,n); p.y-=.42/i0.w;' : '') + ' turn(p,n);\n  vN=n; vW=p; ' + (k.equals(Kind_BLOCK_getInstance()) ? 'vC=i2.rgb; vU=vec4(aCol.xy,aCol.zw*4.); vI=vec4(i3.x,i3.y,i3.z,floor(aMat.y*255.+.5)); vM=vec4(aMat.x,aMat.z,i2.w,i3.w);' : 'vec3 c=mix(aCol.rgb, i2.rgb, aCol.a); vC=c*c; vM=vec4(aMat.x, aMat.z, aMat.w+max(i2.w,0.), min(i2.w,0.));') + '\n  vec4 s=uSunVP*vec4(p,1.); vS=s.xyz*.5+.5; gl_Position=uVP*vec4(p,1.); }\n');
  };
  protoOf(Shaders).l13 = function (k) {
    return '#version 300 es\n\nlayout(location=0) in vec3 aPos; layout(location=1) in vec4 aNor; layout(location=2) in vec4 aCol; layout(location=3) in vec4 aMat;\nlayout(location=4) in vec4 i0; layout(location=5) in vec4 i1; layout(location=6) in vec4 i2; layout(location=7) in vec4 i3;\nuniform mat4 uVP; uniform mat4 uSunVP;\n' + place_0(this, k) + ('\nvoid main(){ vec3 p=aPos, n=aNor.xyz; ' + (k.equals(Kind_FRIEND_getInstance()) ? 'limbs(p,n); p.y-=.42/i0.w;' : '') + ' turn(p,n); gl_Position=uSunVP*vec4(p,1.); }\n');
  };
  protoOf(Shaders).k13 = function () {
    return '#version 300 es\nprecision highp float;\n\nuniform highp sampler2DShadow uShadow; uniform vec4 uTexel;\nfloat sun(vec3 s){\n  if(s.x<0.||s.y<0.||s.x>1.||s.y>1.||s.z>1.) return 1.;\n  float z=s.z-uTexel.z; vec2 t=uTexel.xy*.9;\n  return (texture(uShadow,vec3(s.xy+vec2(-t.x,-.4*t.y),z))+texture(uShadow,vec3(s.xy+vec2(.4*t.x,-t.y),z))+texture(uShadow,vec3(s.xy+vec2(t.x,.4*t.y),z))+texture(uShadow,vec3(s.xy+vec2(-.4*t.x,t.y),z)))*.25;\n}\n\nin vec3 vN; in vec3 vC; in vec3 vW; in vec4 vM; in vec3 vS; out vec4 o;\nuniform vec3 uEye, uL, uSunC, uSky, uEarth, uFog; uniform float uHaze;\nvec3 light(vec3 base, vec3 N, vec3 V, float ao, float gloss, float glow){\n  float nl=dot(N,uL); float sh=nl>0.?sun(vS+vec3(0.,0.,-.0012*(1.-nl))):1.; float d=clamp(nl*.88+.12,0.,1.)*sh;\n  vec3 amb=mix(uEarth,uSky,N.y*.5+.5)*(ao*.85+.15*ao*ao); vec3 c=base*(amb+uSunC*d*mix(1.,ao,.35));\n  vec3 H=normalize(uL+V); float sp=pow(max(dot(N,H),0.),mix(10.,120.,gloss)); c+=uSunC*sp*gloss*gloss*.5*sh;\n  float f=pow(1.-max(dot(N,V),0.),3.); c+=uSky*f*(.05+.3*gloss)*ao;\n  vec3 R=reflect(-V,N); float g=gloss*gloss*ao; c+=g*(uSky*.16*smoothstep(-.1,.9,R.y)+uSunC*.36*smoothstep(.09,.03,abs(dot(R.xz,vec2(.83,.56))-.34))*step(.1,R.y));\n  return c+base*glow*.9;\n}\nvec3 done(vec3 c){ float d=length(uEye-vW); c=mix(c,uFog*uFog,clamp((d-uHaze)/110.,0.,.80)); return sqrt(c/(1.+max(c-.75,0.)*.55)); }\n\nvoid main(){ vec3 c=light(vC,normalize(vN),normalize(uEye-vW),vM.x,vM.y,vM.z); c*=1.+vM.w; o=vec4(done(c),1.); }\n';
  };
  var Shaders_instance;
  function Shaders_getInstance() {
    return Shaders_instance;
  }
  function get_USUAL() {
    _init_properties_Skin_kt__237au5();
    return USUAL;
  }
  var USUAL;
  function Skin(id, look, base) {
    this.qh_1 = id;
    this.rh_1 = look;
    this.sh_1 = base;
    this.th_1 = this.sh_1 === 4;
    this.uh_1 = 1.0;
    this.vh_1 = 16777215;
    this.wh_1 = -1;
    this.xh_1 = null;
    var tmp = this;
    // Inline function 'kotlin.intArrayOf' call
    tmp.yh_1 = new Int32Array([16777215]);
    this.zh_1 = false;
    this.ai_1 = HashSet_init_$Create$();
    this.bi_1 = ArrayList_init_$Create$();
    this.ci_1 = ArrayList_init_$Create$();
    this.di_1 = null;
    this.ei_1 = 16777215;
    this.fi_1 = null;
    this.gi_1 = 16777215;
    this.hi_1 = '12';
    this.ii_1 = null;
    this.ji_1 = 16777215;
    this.ki_1 = 0.3;
    var tmp_0 = this;
    // Inline function 'kotlin.intArrayOf' call
    tmp_0.li_1 = new Int32Array([]);
    this.mi_1 = 0;
    var tmp_1 = this;
    // Inline function 'kotlin.intArrayOf' call
    tmp_1.ni_1 = new Int32Array([]);
    this.oi_1 = false;
    this.pi_1 = 15223366;
    this.qi_1 = 13538914;
    this.ri_1 = null;
    this.si_1 = 16777215;
    this.ti_1 = -1;
    var tmp_2 = this;
    // Inline function 'kotlin.intArrayOf' call
    tmp_2.ui_1 = new Int32Array([16777215]);
    this.vi_1 = 0;
    this.wi_1 = false;
    var tmp_3 = this;
    // Inline function 'kotlin.intArrayOf' call
    tmp_3.xi_1 = new Int32Array([]);
    this.yi_1 = 16766774;
    this.zi_1 = 0;
    var tmp_4 = this;
    // Inline function 'kotlin.intArrayOf' call
    tmp_4.aj_1 = new Int32Array([]);
    var tmp_5 = this;
    // Inline function 'kotlin.intArrayOf' call
    tmp_5.bj_1 = new Int32Array([]);
  }
  protoOf(Skin).j14 = function (mesh, isles, spots, tints, from, to, bob, yaw) {
    var tmp0 = this.bi_1;
    var tmp;
    // Inline function 'kotlin.collections.isEmpty' call
    if (tints.length === 0) {
      // Inline function 'kotlin.intArrayOf' call
      tmp = new Int32Array([16777215]);
    } else {
      tmp = tints;
    }
    // Inline function 'kotlin.collections.plusAssign' call
    var element = new Deco(mesh, isles, spots, tmp, from, to, bob, yaw);
    tmp0.e(element);
  };
  protoOf(Skin).k14 = function (mesh, isles, spots, tints, from, to, bob, yaw, $super) {
    from = from === VOID ? 1.0 : from;
    to = to === VOID ? from : to;
    bob = bob === VOID ? 0.0 : bob;
    yaw = yaw === VOID ? 0.0 : yaw;
    var tmp;
    if ($super === VOID) {
      this.j14(mesh, isles, spots, tints, from, to, bob, yaw);
      tmp = Unit_instance;
    } else {
      tmp = $super.j14.call(this, mesh, isles, spots, tints, from, to, bob, yaw);
    }
    return tmp;
  };
  protoOf(Skin).l14 = function (n) {
    // Inline function 'kotlin.collections.plusAssign' call
    var this_0 = this.ai_1;
    addAll_0(this_0, n);
  };
  protoOf(Skin).m14 = function (k, n, size, c, pace) {
    var tmp0 = this.ci_1;
    // Inline function 'kotlin.collections.plusAssign' call
    var element = new Air(k, n, size, c, pace);
    tmp0.e(element);
  };
  protoOf(Skin).n14 = function (k, n, size, c, pace, $super) {
    pace = pace === VOID ? 1.0 : pace;
    var tmp;
    if ($super === VOID) {
      this.m14(k, n, size, c, pace);
      tmp = Unit_instance;
    } else {
      tmp = $super.m14.call(this, k, n, size, c, pace);
    }
    return tmp;
  };
  protoOf(Skin).o12 = function () {
    // Inline function 'kotlin.collections.map' call
    var this_0 = this.bi_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.f();
    while (_iterator__ex2g4s.g()) {
      var item = _iterator__ex2g4s.h();
      var tmp$ret$2 = item.wv_1;
      destination.e(tmp$ret$2);
    }
    var tmp = destination;
    var tmp0_elvis_lhs = this.xh_1;
    var tmp_0 = plus(tmp, tmp0_elvis_lhs == null ? emptyList() : tmp0_elvis_lhs);
    var tmp_1 = this.di_1;
    var tmp_2 = this.fi_1;
    var tmp_3 = this.ii_1;
    var tmp_4 = !(this.fi_1 == null) ? 'pole' : null;
    var tmp_5;
    // Inline function 'kotlin.collections.isNotEmpty' call
    // Inline function 'kotlin.collections.isEmpty' call
    if (!(this.li_1.length === 0)) {
      tmp_5 = 'kite';
    } else {
      tmp_5 = null;
    }
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = distinct(plus(tmp_0, listOfNotNull([tmp_1, tmp_2, tmp_3, tmp_4, tmp_5, this.mi_1 > 0 ? 'ghost' : null])));
    // Inline function 'kotlin.collections.filterTo' call
    var destination_0 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_0 = tmp0.f();
    while (_iterator__ex2g4s_0.g()) {
      var element = _iterator__ex2g4s_0.h();
      if (get_FEAST().h1(element)) {
        destination_0.e(element);
      }
    }
    return plus(destination_0, listOfNotNull_0(this.ri_1));
  };
  function Deco(mesh, isles, spots, tints, from, to, bob, yaw) {
    this.wv_1 = mesh;
    this.xv_1 = isles;
    this.yv_1 = spots;
    this.zv_1 = tints;
    this.aw_1 = from;
    this.bw_1 = to;
    this.cw_1 = bob;
    this.dw_1 = yaw;
  }
  function Air(kind, n, size, colors, pace) {
    pace = pace === VOID ? 1.0 : pace;
    this.f11_1 = kind;
    this.g11_1 = n;
    this.h11_1 = size;
    this.i11_1 = colors;
    this.j11_1 = pace;
  }
  var static_init_called_7;
  function static_init_7() {
    if (static_init_called_7)
      return Unit_instance;
    static_init_called_7 = true;
    Drift_SNOW_instance = new Drift('SNOW', 0);
    Drift_GLOW_instance = new Drift('GLOW', 1);
    Drift_PETAL_instance = new Drift('PETAL', 2);
    Drift_PAPER_instance = new Drift('PAPER', 3);
    Drift_RISE_instance = new Drift('RISE', 4);
    Drift_WORKS_instance = new Drift('WORKS', 5);
    Drift_MIST_instance = new Drift('MIST', 6);
    Drift_JET_instance = new Drift('JET', 7);
    Drift_SPARK_instance = new Drift('SPARK', 8);
  }
  var Drift_SNOW_instance;
  var Drift_GLOW_instance;
  var Drift_PETAL_instance;
  var Drift_PAPER_instance;
  var Drift_RISE_instance;
  var Drift_WORKS_instance;
  var Drift_MIST_instance;
  var Drift_JET_instance;
  var Drift_SPARK_instance;
  function Drift(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function feast(id) {
    _init_properties_Skin_kt__237au5();
    var tmp;
    switch (id) {
      case 'christmas':
        // Inline function 'com.thanhdesign.towersmashcove.engine.skin' call

        var look = new Look(2768783, 11123186, 6266840, 2575516, 16777215, 15660031, 10135244, 13227764, 4172170, 13226743, 16773340, 12175610, 8689356, 15659772, 12042978, 10914686);
        // Inline function 'kotlin.apply' call

        var this_0 = new Skin(id, look, 3);
        this_0.qi_1 = look.qv_1;
        this_0.th_1 = true;
        this_0.uh_1 = 0.0;
        this_0.di_1 = 'lights';
        this_0.ei_1 = 16007247;
        this_0.fi_1 = 'lights';
        this_0.gi_1 = 16763176;
        this_0.k14('gift', '123', 'AD', new Int32Array([15021116, 3119708, 3376383]));
        this_0.k14('candle', '123', 'B', new Int32Array([]));
        this_0.k14('starlamp', '12', 'E', new Int32Array([16767082]));
        this_0.n14(Drift_SNOW_getInstance(), 70, 0.05, new Int32Array([16777215]));
        this_0.n14(Drift_GLOW_getInstance(), 14, 0.12, new Int32Array([16771496]));
        this_0.pi_1 = 3119708;
        this_0.ri_1 = 'orn_hat';
        this_0.si_1 = 15021116;
        var tmp_0 = this_0;
        // Inline function 'kotlin.intArrayOf' call

        tmp_0.ui_1 = new Int32Array([16777215, 16777215, 16767082]);
        this_0.vi_1 = 3;
        var tmp_1 = this_0;
        // Inline function 'kotlin.intArrayOf' call

        tmp_1.xi_1 = new Int32Array([16007247, 3654231, 16777215, 16763176]);
        var tmp_2 = this_0;
        // Inline function 'kotlin.intArrayOf' call

        tmp_2.aj_1 = new Int32Array([16777215]);
        this_0.ti_1 = 13187648;
        tmp = this_0;
        break;
      case 'christmas-east':
        // Inline function 'com.thanhdesign.towersmashcove.engine.skin' call

        var look_0 = new Look(1317709, 4872104, 2841254, 1320026, 14082815, 15002363, 7108264, 9411536, 3116926, 7305920, 15131391, 10727666, 5660830, 13226224, 8884420, 8021128);
        // Inline function 'kotlin.apply' call

        var this_1 = new Skin(id, look_0, 3);
        this_1.qi_1 = look_0.qv_1;
        this_1.th_1 = true;
        this_1.uh_1 = 0.0;
        this_1.di_1 = 'lights';
        this_1.ei_1 = 16763176;
        this_1.fi_1 = 'lights';
        this_1.k14('gift', '123', 'A', new Int32Array([3108816, 15021116, 16763176]));
        this_1.k14('candle', '123', 'BD', new Int32Array([]));
        this_1.m14(Drift_SNOW_getInstance(), 50, 0.05, new Int32Array([16777215]), 0.7);
        this_1.n14(Drift_GLOW_getInstance(), 18, 0.14, new Int32Array([16771496]));
        this_1.pi_1 = 3104688;
        this_1.ri_1 = 'orn_bow';
        this_1.si_1 = 16763176;
        var tmp_3 = this_1;
        // Inline function 'kotlin.intArrayOf' call

        tmp_3.ui_1 = new Int32Array([16773320]);
        var tmp_4 = this_1;
        // Inline function 'kotlin.intArrayOf' call

        tmp_4.xi_1 = new Int32Array([16763176, 16777215, 3376383]);
        this_1.ti_1 = 3104688;
        tmp = this_1;
        break;
      case 'new-year':
        // Inline function 'com.thanhdesign.towersmashcove.engine.skin' call

        var look_1 = new Look(1448522, 5984168, 3496368, 1515356, 13623551, 10130376, 6250904, 3882886, 4102054, 8156356, 14998783, 10529010, 5264026, 12567790, 8554690, 8021128);
        // Inline function 'kotlin.apply' call

        var this_2 = new Skin(id, look_1, 4);
        this_2.qi_1 = look_1.qv_1;
        this_2.uh_1 = 0.0;
        this_2.di_1 = 'lights';
        this_2.ei_1 = 16763176;
        this_2.fi_1 = 'lights';
        this_2.gi_1 = 16743616;
        this_2.k14('gift', '123', 'AD', new Int32Array([10311669, 16743616, 2935784]));
        this_2.m14(Drift_WORKS_getInstance(), 26, 0.3, new Int32Array([16766774, 16743616, 2935784, 11566335, 16777215]), 1.1);
        this_2.m14(Drift_PAPER_getInstance(), 20, 0.06, new Int32Array([16359591, 10216363, 16770196, 10076927, 13544442]), 0.5);
        this_2.pi_1 = 8015832;
        this_2.ri_1 = 'orn_hat';
        this_2.si_1 = 16763176;
        var tmp_5 = this_2;
        // Inline function 'kotlin.intArrayOf' call

        tmp_5.ui_1 = new Int32Array([16769162]);
        var tmp_6 = this_2;
        // Inline function 'kotlin.intArrayOf' call

        tmp_6.xi_1 = new Int32Array([16763176, 16769162, 16777215, 16743616]);
        this_2.zi_1 = 3;
        this_2.ti_1 = 16763176;
        tmp = this_2;
        break;
      case 'tet-vn':
        // Inline function 'com.thanhdesign.towersmashcove.engine.skin' call

        var look_2 = new Look(7324658, 16773596, 5230796, 2461903, 16777215, 16376752, 12760766, 10145934, 6276458, 16775152, 16773590, 13229302, 10335934, 16510934, 14731684, 12946006);
        // Inline function 'kotlin.apply' call

        var this_3 = new Skin(id, look_2, 0);
        this_3.qi_1 = look_2.qv_1;
        this_3.xh_1 = listOf_0(['blossom', 'blossom', 'palm', 'bush']);
        var tmp_7 = this_3;
        // Inline function 'kotlin.intArrayOf' call

        tmp_7.yh_1 = new Int32Array([16748472, 16765500]);
        this_3.zh_1 = true;
        this_3.l14(['parasol', 'castle', 'ball']);
        this_3.k14('tetset', '123', 'A', new Int32Array([]));
        this_3.k14('blooms', '12', 'BE', new Int32Array([16765500]));
        this_3.k14('lantern', '123', 'D', new Int32Array([14690350]));
        this_3.k14('drum', '1', 'C', new Int32Array([14165548]));
        this_3.di_1 = 'bunting';
        this_3.ei_1 = 14690350;
        this_3.n14(Drift_PETAL_getInstance(), 36, 0.11, new Int32Array([16752322, 16769126]));
        this_3.pi_1 = 14690350;
        this_3.ri_1 = 'orn_bow';
        this_3.si_1 = 14690350;
        var tmp_8 = this_3;
        // Inline function 'kotlin.intArrayOf' call

        tmp_8.ui_1 = new Int32Array([16770028]);
        var tmp_9 = this_3;
        // Inline function 'kotlin.intArrayOf' call

        tmp_9.xi_1 = new Int32Array([14690350, 16763176]);
        var tmp_10 = this_3;
        // Inline function 'kotlin.intArrayOf' call

        tmp_10.bj_1 = new Int32Array([16752322, 16769126]);
        this_3.ti_1 = 14690350;
        tmp = this_3;
        break;
      case 'lunar-cn':
        // Inline function 'com.thanhdesign.towersmashcove.engine.skin' call

        var look_3 = new Look(2826078, 14254702, 8019892, 3023974, 16770764, 13213864, 8152208, 5980030, 5151884, 14721168, 16769732, 12626152, 8019094, 15785168, 11570336, 11036748);
        // Inline function 'kotlin.apply' call

        var this_4 = new Skin(id, look_3, 4);
        this_4.qi_1 = look_3.qv_1;
        this_4.uh_1 = 0.0;
        this_4.l14(['tent', 'fire']);
        this_4.xh_1 = listOf_0(['blossom', 'palm', 'bush']);
        var tmp_11 = this_4;
        // Inline function 'kotlin.intArrayOf' call

        tmp_11.yh_1 = new Int32Array([15756444]);
        this_4.k14('lantern', '12', 'AD', new Int32Array([14690350]));
        this_4.ii_1 = 'lantern';
        this_4.ji_1 = 14690350;
        this_4.k14('drum', '1', 'C', new Int32Array([14165548]));
        this_4.k14('tray', '12', 'B', new Int32Array([16747051]));
        this_4.di_1 = 'lights';
        this_4.ei_1 = 14690350;
        this_4.m14(Drift_WORKS_getInstance(), 26, 0.3, new Int32Array([16766774, 16734794]), 2.2);
        this_4.n14(Drift_RISE_getInstance(), 12, 0.35, new Int32Array([16756832]));
        this_4.m14(Drift_PAPER_getInstance(), 16, 0.06, new Int32Array([14690350, 16763176]), 0.5);
        this_4.pi_1 = 14165548;
        this_4.ri_1 = 'orn_bow';
        this_4.si_1 = 14690350;
        var tmp_12 = this_4;
        // Inline function 'kotlin.intArrayOf' call

        tmp_12.ui_1 = new Int32Array([16767370]);
        var tmp_13 = this_4;
        // Inline function 'kotlin.intArrayOf' call

        tmp_13.xi_1 = new Int32Array([14690350, 16763176]);
        this_4.zi_1 = 2;
        this_4.ti_1 = 13183022;
        tmp = this_4;
        break;
      case 'seollal-kr':
        // Inline function 'com.thanhdesign.towersmashcove.engine.skin' call

        var look_4 = new Look(8238826, 16510950, 8373982, 4163268, 16777215, 15854820, 11842242, 14081256, 6269068, 16777215, 16773854, 13359348, 10531020, 16052200, 13616828, 11569774);
        // Inline function 'kotlin.apply' call

        var this_5 = new Skin(id, look_4, 0);
        this_5.qi_1 = look_4.qv_1;
        this_5.wh_1 = Companion_getInstance_15().vv(this_5.rh_1.jv_1, 16777215, 0.55);
        this_5.xh_1 = listOf_0(['pine', 'pine', 'blossom', 'bush']);
        var tmp_14 = this_5;
        // Inline function 'kotlin.intArrayOf' call

        tmp_14.yh_1 = new Int32Array([16766692]);
        this_5.l14(['parasol', 'castle', 'ball']);
        var tmp_15 = this_5;
        // Inline function 'kotlin.intArrayOf' call

        tmp_15.li_1 = new Int32Array([3376383, 16763176, 3654231]);
        this_5.k14('tray', '123', 'A', new Int32Array([16054012]), 1.5);
        this_5.k14('drum', '1', 'C', new Int32Array([14165548]));
        this_5.di_1 = 'bunting';
        this_5.ei_1 = 15221626;
        this_5.m14(Drift_SNOW_getInstance(), 20, 0.045, new Int32Array([16777215]), 0.6);
        this_5.pi_1 = 3108816;
        this_5.ri_1 = 'orn_bow';
        this_5.si_1 = 15221626;
        var tmp_16 = this_5;
        // Inline function 'kotlin.intArrayOf' call

        tmp_16.xi_1 = new Int32Array([16007247, 16763176, 3654231, 3376383, 16743616]);
        this_5.yi_1 = 16777215;
        this_5.ti_1 = 4157391;
        tmp = this_5;
        break;
      case 'carnival':
        // Inline function 'com.thanhdesign.towersmashcove.engine.skin' call

        var look_5 = new Look(3516661, 16773304, 3135176, 1806304, 16777215, 16769690, 12890312, 7327612, 4180070, 16777215, 16773836, 12901114, 9746628, 16773316, 15255696, 12946006);
        // Inline function 'kotlin.apply' call

        var this_6 = new Skin(id, look_5, 0);
        this_6.qi_1 = look_5.qv_1;
        this_6.l14(['castle']);
        this_6.k14('drum', '123', 'AD', new Int32Array([16763176, 3654231, 16743616, 2935784, 10311669, 16747051]));
        this_6.di_1 = 'bunting';
        this_6.ei_1 = 10311669;
        this_6.fi_1 = 'bunting';
        this_6.gi_1 = 16734888;
        this_6.n14(Drift_PAPER_getInstance(), 60, 0.075, new Int32Array([16007247, 3376383, 3654231, 16763176, 10311669, 16747051, 16743616, 2935784]));
        this_6.n14(Drift_PETAL_getInstance(), 10, 0.2, new Int32Array([16734888, 2935784, 16763176]));
        this_6.pi_1 = 10311669;
        this_6.ri_1 = 'orn_hat';
        this_6.si_1 = 16743616;
        var tmp_17 = this_6;
        // Inline function 'kotlin.intArrayOf' call

        tmp_17.ui_1 = new Int32Array([16359591, 10076927, 10215851, 16770196, 13544442, 16762261, 16760544, 9889268]);
        var tmp_18 = this_6;
        // Inline function 'kotlin.intArrayOf' call

        tmp_18.bj_1 = new Int32Array([16734888, 2935784, 16763176]);
        this_6.ti_1 = 16734888;
        tmp = this_6;
        break;
      case 'valentine':
        // Inline function 'com.thanhdesign.towersmashcove.engine.skin' call

        var look_6 = new Look(11111402, 16768210, 12560108, 7297212, 16774900, 16243406, 11772104, 11045583, 6142112, 16770794, 16771288, 14272242, 10916036, 16444134, 13941963, 12088144);
        // Inline function 'kotlin.apply' call

        var this_7 = new Skin(id, look_6, 1);
        this_7.qi_1 = look_6.qv_1;
        this_7.xh_1 = listOf_0(['blossom', 'palm', 'bush']);
        var tmp_19 = this_7;
        // Inline function 'kotlin.intArrayOf' call

        tmp_19.yh_1 = new Int32Array([16740252]);
        this_7.l14(['castle', 'ball']);
        this_7.k14('heart', '123', 'AD', new Int32Array([16007247, 16743616]), 1.3, VOID, 0.5);
        this_7.ii_1 = 'heart';
        this_7.ji_1 = 16734858;
        this_7.ki_1 = 0.5;
        this_7.k14('blooms', '123', 'B', new Int32Array([15217738]));
        this_7.k14('candle', '1', 'C', new Int32Array([]));
        this_7.di_1 = 'bunting';
        this_7.ei_1 = 16734858;
        this_7.n14(Drift_PETAL_getInstance(), 18, 0.11, new Int32Array([16748464, 16777215]));
        this_7.pi_1 = 15026282;
        this_7.ri_1 = 'orn_bow';
        this_7.si_1 = 16734858;
        var tmp_20 = this_7;
        // Inline function 'kotlin.intArrayOf' call

        tmp_20.ui_1 = new Int32Array([16761558]);
        var tmp_21 = this_7;
        // Inline function 'kotlin.intArrayOf' call

        tmp_21.xi_1 = new Int32Array([16734858, 16007247, 16777215]);
        this_7.yi_1 = 16752322;
        this_7.ti_1 = 16734858;
        tmp = this_7;
        break;
      case 'eid-fitr':
        // Inline function 'com.thanhdesign.towersmashcove.engine.skin' call

        var look_7 = new Look(1060954, 4164764, 3112864, 1194592, 13628136, 11057328, 6257804, 3107444, 4169852, 6267052, 15266016, 10539212, 5012612, 13624540, 8825510, 9071192);
        // Inline function 'kotlin.apply' call

        var this_8 = new Skin(id, look_7, 4);
        this_8.qi_1 = look_7.qv_1;
        this_8.uh_1 = -0.95;
        this_8.vh_1 = 16774352;
        this_8.l14(['fire']);
        this_8.xh_1 = listOf_0(['palm', 'palm', 'palm', 'bush']);
        this_8.k14('fanous', '12', 'AD', new Int32Array([16763176, 3657888, 4892927, 16763176]), 1.3);
        this_8.ii_1 = 'fanous';
        this_8.ji_1 = 16763176;
        this_8.ki_1 = 0.45;
        this_8.k14('tray', '12', 'B', new Int32Array([8014380]));
        this_8.k14('starlamp', '123', 'E', new Int32Array([16767082]));
        this_8.di_1 = 'lights';
        this_8.ei_1 = 16763176;
        this_8.n14(Drift_GLOW_getInstance(), 22, 0.16, new Int32Array([16771496]));
        this_8.pi_1 = 2271364;
        this_8.ri_1 = 'orn_bow';
        this_8.si_1 = 3126666;
        var tmp_22 = this_8;
        // Inline function 'kotlin.intArrayOf' call

        tmp_22.ui_1 = new Int32Array([16773312]);
        var tmp_23 = this_8;
        // Inline function 'kotlin.intArrayOf' call

        tmp_23.xi_1 = new Int32Array([3654231, 16763176, 16777215]);
        this_8.ti_1 = 3126666;
        tmp = this_8;
        break;
      case 'eid-adha':
        // Inline function 'com.thanhdesign.towersmashcove.engine.skin' call

        var look_8 = new Look(1318492, 5005236, 3103920, 1386080, 13162751, 11053256, 6055064, 3425407, 3968928, 7306436, 14736639, 10266864, 5002388, 12897006, 8423616, 8021128);
        // Inline function 'kotlin.apply' call

        var this_9 = new Skin(id, look_8, 4);
        this_9.qi_1 = look_8.qv_1;
        this_9.uh_1 = -0.95;
        this_9.vh_1 = 16774352;
        this_9.l14(['fire', 'gull']);
        this_9.xh_1 = listOf_0(['palm', 'palm', 'palm', 'bush']);
        this_9.k14('fanous', '12', 'AD', new Int32Array([4892927, 16054012, 16763176, 4892927]), 1.3);
        this_9.ii_1 = 'fanous';
        this_9.ji_1 = 4892927;
        this_9.ki_1 = 0.45;
        this_9.k14('tray', '12', 'B', new Int32Array([8014380, 16761404]));
        this_9.k14('starlamp', '123', 'E', new Int32Array([16054012]));
        this_9.di_1 = 'lights';
        this_9.ei_1 = 10274047;
        this_9.n14(Drift_GLOW_getInstance(), 22, 0.16, new Int32Array([16771496]));
        this_9.pi_1 = 4161504;
        this_9.ri_1 = 'orn_bow';
        this_9.si_1 = 4161504;
        var tmp_24 = this_9;
        // Inline function 'kotlin.intArrayOf' call

        tmp_24.ui_1 = new Int32Array([14477567]);
        var tmp_25 = this_9;
        // Inline function 'kotlin.intArrayOf' call

        tmp_25.xi_1 = new Int32Array([3376383, 16777215, 16763176]);
        this_9.ti_1 = 4161504;
        tmp = this_9;
        break;
      case 'holi':
        // Inline function 'com.thanhdesign.towersmashcove.engine.skin' call

        var look_9 = new Look(5223669, 16773848, 3526870, 1935064, 16777215, 16311476, 12432582, 9423758, 5620844, 16777215, 16774110, 12900602, 9417928, 16182230, 14272166, 12946006);
        // Inline function 'kotlin.apply' call

        var this_10 = new Skin(id, look_9, 0);
        this_10.qi_1 = look_9.qv_1;
        // Inline function 'kotlin.intArrayOf' call

        var six = new Int32Array([16727434, 16765470, 2278750, 2926847, 16742938, 10311669]);
        this_10.l14(['castle', 'ball']);
        this_10.k14('tray', '123', 'AB', six.slice(), 1.4);
        this_10.k14('bucket', '123', 'D', new Int32Array([16727434, 2926847, 16765470]), 1.3);
        this_10.k14('drum', '1', 'C', new Int32Array([16742938]));
        this_10.ni_1 = six;
        this_10.di_1 = 'bunting';
        this_10.ei_1 = 16727434;
        this_10.n14(Drift_MIST_getInstance(), 10, 1.6, six.slice());
        this_10.pi_1 = 16727434;
        this_10.ri_1 = 'orn_garland';
        this_10.si_1 = 16747034;
        this_10.ui_1 = six;
        this_10.aj_1 = six;
        this_10.ti_1 = 16727434;
        tmp = this_10;
        break;
      case 'nowruz-ir':
      case 'nowruz':
        // Inline function 'com.thanhdesign.towersmashcove.engine.skin' call

        var look_10 = new Look(6274546, 15398874, 4575168, 2068428, 16777215, 15918256, 11843768, 8835198, 6081374, 16777215, 16774876, 12902636, 9616552, 15920848, 13618084, 12159574);
        // Inline function 'kotlin.apply' call

        var this_11 = new Skin(id, look_10, 0);
        this_11.qi_1 = look_10.qv_1;
        this_11.xh_1 = listOf_0(['blossom', 'tree', 'bush']);
        var tmp_26 = this_11;
        // Inline function 'kotlin.intArrayOf' call

        tmp_26.yh_1 = new Int32Array([16756940, 16777215]);
        this_11.l14(['parasol', 'castle', 'ball']);
        this_11.k14('sabzeh', '123', 'A', new Int32Array([15217738]), 1.4);
        this_11.k14('egg', '123', 'BC', new Int32Array([16743616, 2935784, 16763176, 10311669, 3654231, 16747051]), 1.1, 1.6);
        this_11.k14('blooms', '123', 'D', new Int32Array([15217738, 9269222]));
        this_11.k14('candle', '1', 'E', new Int32Array([]));
        this_11.di_1 = 'bunting';
        this_11.ei_1 = 2935784;
        this_11.n14(Drift_PETAL_getInstance(), 24, 0.11, new Int32Array([16777215, 16761560]));
        this_11.pi_1 = 2275528;
        this_11.ri_1 = 'orn_garland';
        this_11.si_1 = 16743616;
        var tmp_27 = this_11;
        // Inline function 'kotlin.intArrayOf' call

        tmp_27.ui_1 = new Int32Array([15138784]);
        var tmp_28 = this_11;
        // Inline function 'kotlin.intArrayOf' call

        tmp_28.xi_1 = new Int32Array([3654231, 16743616, 16763176, 2935784]);
        var tmp_29 = this_11;
        // Inline function 'kotlin.intArrayOf' call

        tmp_29.bj_1 = new Int32Array([16777215, 16761560]);
        this_11.ti_1 = 2935784;
        tmp = this_11;
        break;
      case 'easter':
      case 'easter-east':
        var red = id === 'easter-east';
        // Inline function 'com.thanhdesign.towersmashcove.engine.skin' call

        var look_11 = new Look(red ? 7651060 : 8176886, red ? 16773336 : 16774116, 7330000, 3840984, 16777215, 16181432, 12893388, 10803344, 8047458, 16777215, 16774624, 13623544, 10535096, 16314588, 14470576, 12946006);
        // Inline function 'kotlin.apply' call

        var this_12 = new Skin(id, look_11, 0);
        this_12.qi_1 = look_11.qv_1;
        this_12.xh_1 = listOf_0(['blossom', 'tree', 'bush']);
        var tmp_30 = this_12;
        // Inline function 'kotlin.intArrayOf' call

        tmp_30.yh_1 = new Int32Array([16761048, 16777215]);
        this_12.l14(['parasol', 'castle', 'ball']);
        this_12.n14(Drift_PETAL_getInstance(), 18, 0.11, new Int32Array([16777215, 16761560]));
        var tmp_31 = this_12;
        // Inline function 'kotlin.intArrayOf' call

        tmp_31.ui_1 = new Int32Array([16774856]);
        this_12.di_1 = 'bunting';
        this_12.ri_1 = 'orn_bow';
        if (red) {
          this_12.k14('egg', '123', 'ABC', new Int32Array([14165548]), 1.1, 1.7);
          this_12.k14('tray', '123', 'D', new Int32Array([14725216]));
          this_12.k14('candle', '123', 'E', new Int32Array([]));
          this_12.ei_1 = 14165548;
          this_12.pi_1 = 14165548;
          this_12.si_1 = 14165548;
          var tmp_32 = this_12;
          // Inline function 'kotlin.intArrayOf' call
          tmp_32.xi_1 = new Int32Array([14165548, 16763176, 16777215]);
          this_12.ti_1 = 14165548;
        } else {
          this_12.k14('egg', '123', 'ABCD', new Int32Array([16743616, 2935784, 16763176, 10311669, 3654231, 16747051]), 1.1, 1.9);
          this_12.k14('blooms', '123', 'E', new Int32Array([16765500]));
          this_12.ei_1 = 16752328;
          this_12.pi_1 = 10124266;
          this_12.si_1 = 16765500;
          var tmp_33 = this_12;
          // Inline function 'kotlin.intArrayOf' call
          tmp_33.xi_1 = new Int32Array([16757713, 11069183, 16770442, 13218047, 11856800]);
          this_12.yi_1 = 16777215;
          this_12.ti_1 = 11569904;
        }

        tmp = this_12;
        break;
      case 'songkran':
      case 'khmer-lao-new-year':
      case 'season-sun':
        // Inline function 'com.thanhdesign.towersmashcove.engine.skin' call

        var look_12 = new Look(3123448, 14219007, 2676960, 1347808, 16777215, 16508584, 12368072, 7655052, 4769896, 16777215, 16774880, 12639484, 8961232, 16051408, 14207144, 12946006);
        // Inline function 'kotlin.apply' call

        var this_13 = new Skin(id, look_12, 0);
        this_13.qi_1 = look_12.qv_1;
        this_13.k14('bucket', '123', 'AD', new Int32Array([14213356, 16743616, 2935784, 16763176, 14213356, 3654231]), 1.3);
        this_13.k14('blooms', '123', 'E', new Int32Array([16777215, 16765500]));
        var tmp_34 = this_13;
        // Inline function 'kotlin.intArrayOf' call

        tmp_34.li_1 = new Int32Array([16007247, 16763176, 10311669]);
        this_13.ii_1 = 'bucket';
        this_13.ji_1 = 14213356;
        this_13.ki_1 = 0.6;
        this_13.di_1 = 'bunting';
        this_13.ei_1 = 2935784;
        this_13.m14(Drift_JET_getInstance(), 4, 0.1, new Int32Array([12578815]), 1.5);
        this_13.pi_1 = 1620192;
        this_13.ri_1 = 'orn_garland';
        this_13.si_1 = 16777215;
        var tmp_35 = this_13;
        // Inline function 'kotlin.intArrayOf' call

        tmp_35.ui_1 = new Int32Array([10216703]);
        this_13.wi_1 = true;
        this_13.ti_1 = 1620192;
        tmp = this_13;
        break;
      case 'mid-autumn':
        // Inline function 'com.thanhdesign.towersmashcove.engine.skin' call

        var look_13 = new Look(1777498, 6970536, 3824808, 1713760, 16771528, 11575480, 6709908, 4145024, 4887688, 8681656, 16771264, 11577576, 5920404, 14996688, 9734320, 9069648);
        // Inline function 'kotlin.apply' call

        var this_14 = new Skin(id, look_13, 4);
        this_14.qi_1 = look_13.qv_1;
        this_14.uh_1 = 1.45;
        this_14.vh_1 = 16773832;
        this_14.l14(['tent']);
        this_14.xh_1 = listOf_0(['tree', 'palm', 'bush']);
        this_14.k14('starlamp', '123', 'AD', new Int32Array([16007247, 16763176, 3654231, 16743616]));
        this_14.ii_1 = 'starlamp';
        this_14.ji_1 = 16763176;
        this_14.ki_1 = 0.4;
        this_14.k14('lantern', '123', 'E', new Int32Array([16747051]));
        this_14.k14('tray', '12', 'B', new Int32Array([14195274]));
        this_14.k14('drum', '1', 'C', new Int32Array([14165548]));
        this_14.di_1 = 'lights';
        this_14.ei_1 = 16747051;
        this_14.n14(Drift_RISE_getInstance(), 12, 0.35, new Int32Array([16756832]));
        this_14.n14(Drift_GLOW_getInstance(), 16, 0.16, new Int32Array([15466368]));
        this_14.pi_1 = 14165548;
        this_14.ri_1 = 'orn_bow';
        this_14.si_1 = 16763176;
        var tmp_36 = this_14;
        // Inline function 'kotlin.intArrayOf' call

        tmp_36.ui_1 = new Int32Array([16769704]);
        var tmp_37 = this_14;
        // Inline function 'kotlin.intArrayOf' call

        tmp_37.xi_1 = new Int32Array([16747051, 16007247, 16763176]);
        this_14.ti_1 = 15903034;
        tmp = this_14;
        break;
      case 'mid-autumn-kr':
        // Inline function 'com.thanhdesign.towersmashcove.engine.skin' call

        var look_14 = new Look(1777498, 6970536, 3824808, 1713760, 16771528, 11575480, 6709908, 4145024, 14250042, 8681656, 16771264, 11577576, 5920404, 14996688, 9734320, 9069648);
        // Inline function 'kotlin.apply' call

        var this_15 = new Skin(id, look_14, 4);
        this_15.qi_1 = look_14.qv_1;
        this_15.uh_1 = 1.45;
        this_15.vh_1 = 16773832;
        this_15.l14(['tent']);
        this_15.xh_1 = listOf_0(['tree', 'tree', 'pine', 'bush']);
        this_15.k14('tray', '12', 'AB', new Int32Array([16747051, 15267032]), 1.3);
        this_15.k14('hay', '1', 'D', new Int32Array([]), 0.8);
        this_15.di_1 = 'lights';
        this_15.ei_1 = 16769184;
        this_15.n14(Drift_PETAL_getInstance(), 20, 0.13, new Int32Array([15237178, 14173487, 15905594]));
        this_15.n14(Drift_GLOW_getInstance(), 12, 0.16, new Int32Array([15466368]));
        this_15.pi_1 = 14165548;
        this_15.ri_1 = 'orn_bow';
        this_15.si_1 = 16763176;
        var tmp_38 = this_15;
        // Inline function 'kotlin.intArrayOf' call

        tmp_38.ui_1 = new Int32Array([16769704]);
        var tmp_39 = this_15;
        // Inline function 'kotlin.intArrayOf' call

        tmp_39.xi_1 = new Int32Array([16747051, 16007247, 16763176]);
        this_15.ti_1 = 15903034;
        tmp = this_15;
        break;
      case 'diwali':
        // Inline function 'com.thanhdesign.towersmashcove.engine.skin' call

        var look_15 = new Look(2364762, 8015016, 4869296, 2038368, 16768192, 12098224, 6970516, 4863360, 4887688, 9069748, 16770248, 12100844, 6312090, 15258844, 10257588, 9069648);
        // Inline function 'kotlin.apply' call

        var this_16 = new Skin(id, look_15, 4);
        this_16.qi_1 = look_15.qv_1;
        this_16.uh_1 = 0.0;
        this_16.l14(['tent', 'fire']);
        this_16.k14('diya', '123', 'FGHI', new Int32Array([]), 1.8);
        this_16.oi_1 = true;
        var tmp_40 = this_16;
        // Inline function 'kotlin.intArrayOf' call

        tmp_40.ni_1 = new Int32Array([16727434, 16765470, 2278750, 16777215]);
        this_16.k14('tray', '12', 'B', new Int32Array([16761404]));
        this_16.k14('lantern', '12', 'D', new Int32Array([16727434, 16763176]));
        this_16.di_1 = 'lights';
        this_16.ei_1 = 16756796;
        this_16.m14(Drift_WORKS_getInstance(), 26, 0.3, new Int32Array([16766774, 16727434, 2278750]), 1.6);
        this_16.m14(Drift_SPARK_getInstance(), 2, 0.12, new Int32Array([16766774]), 3.0);
        this_16.n14(Drift_GLOW_getInstance(), 18, 0.16, new Int32Array([16771496]));
        this_16.pi_1 = 14693258;
        this_16.ri_1 = 'orn_garland';
        this_16.si_1 = 16747034;
        var tmp_41 = this_16;
        // Inline function 'kotlin.intArrayOf' call

        tmp_41.ui_1 = new Int32Array([16769712, 16767370]);
        this_16.vi_1 = 2;
        var tmp_42 = this_16;
        // Inline function 'kotlin.intArrayOf' call

        tmp_42.xi_1 = new Int32Array([16727434, 16763176, 2278750]);
        this_16.zi_1 = 3;
        this_16.ti_1 = 16758059;
        tmp = this_16;
        break;
      case 'halloween':
        // Inline function 'com.thanhdesign.towersmashcove.engine.skin' call

        var look_16 = new Look(1971784, 12610140, 4865946, 1841232, 15257855, 10259120, 5918340, 3812460, 5143668, 9065616, 15785215, 11575528, 6048912, 14208232, 9206960, 8019056);
        // Inline function 'kotlin.apply' call

        var this_17 = new Skin(id, look_16, 4);
        this_17.qi_1 = look_16.qv_1;
        this_17.uh_1 = 1.3;
        this_17.vh_1 = 16773328;
        this_17.l14(['tent', 'fire', 'gull']);
        this_17.xh_1 = listOf_0(['pine', 'tree', 'bush']);
        this_17.k14('jack', '12', 'AB', new Int32Array([]), 1.3, 2.0);
        this_17.k14('jack', '3', 'A', new Int32Array([]), 1.6);
        this_17.ii_1 = 'jack';
        this_17.ki_1 = 0.55;
        this_17.k14('ghost', '12', 'D', new Int32Array([]), 1.4, VOID, 0.6);
        this_17.mi_1 = 2;
        this_17.k14('candle', '1', 'C', new Int32Array([]));
        this_17.di_1 = 'lights';
        this_17.ei_1 = 16747051;
        this_17.n14(Drift_GLOW_getInstance(), 14, 0.16, new Int32Array([13172602]));
        this_17.n14(Drift_MIST_getInstance(), 8, 1.5, new Int32Array([11575528]));
        this_17.pi_1 = 7028640;
        this_17.ri_1 = 'orn_bow';
        this_17.si_1 = 16747051;
        var tmp_43 = this_17;
        // Inline function 'kotlin.intArrayOf' call

        tmp_43.ui_1 = new Int32Array([13213951]);
        var tmp_44 = this_17;
        // Inline function 'kotlin.intArrayOf' call

        tmp_44.xi_1 = new Int32Array([16747051, 10311669, 3812444, 8191850]);
        this_17.yi_1 = 16752704;
        this_17.ti_1 = 16747051;
        tmp = this_17;
        break;
      case 'day-of-the-dead':
        // Inline function 'com.thanhdesign.towersmashcove.engine.skin' call

        var look_17 = new Look(6961820, 16761994, 12089528, 5451916, 16773340, 15251600, 10517664, 9067168, 6267004, 16765104, 16769208, 14202080, 10254504, 16310472, 13674656, 12088144);
        // Inline function 'kotlin.apply' call

        var this_18 = new Skin(id, look_17, 1);
        this_18.qi_1 = look_17.qv_1;
        this_18.l14(['parasol', 'castle', 'ball']);
        this_18.xh_1 = listOf_0(['palm', 'tree', 'bush']);
        this_18.k14('blooms', '123', 'AD', new Int32Array([16751130]), 1.2);
        this_18.k14('candle', '12', 'BC', new Int32Array([]));
        this_18.fi_1 = 'bunting';
        this_18.gi_1 = 2935784;
        this_18.hi_1 = '123';
        this_18.di_1 = 'bunting';
        this_18.ei_1 = 16727434;
        this_18.k14('tray', '12', 'E', new Int32Array([16049352]));
        var tmp_45 = this_18;
        // Inline function 'kotlin.intArrayOf' call

        tmp_45.ni_1 = new Int32Array([16751130, 16761404]);
        this_18.n14(Drift_PETAL_getInstance(), 30, 0.11, new Int32Array([16751130, 16761404]));
        this_18.n14(Drift_GLOW_getInstance(), 12, 0.14, new Int32Array([16769184]));
        this_18.pi_1 = 14693258;
        this_18.ri_1 = 'orn_garland';
        this_18.si_1 = 16751130;
        var tmp_46 = this_18;
        // Inline function 'kotlin.intArrayOf' call

        tmp_46.ui_1 = new Int32Array([16763781]);
        var tmp_47 = this_18;
        // Inline function 'kotlin.intArrayOf' call

        tmp_47.xi_1 = new Int32Array([16727434, 2935784, 16751130, 10311669, 16765470]);
        var tmp_48 = this_18;
        // Inline function 'kotlin.intArrayOf' call

        tmp_48.bj_1 = new Int32Array([16751130, 16761404]);
        this_18.ti_1 = 16727434;
        tmp = this_18;
        break;
      case 'thanksgiving-us':
      case 'thanksgiving-ca':
      case 'season-leaves':
        // Inline function 'com.thanhdesign.towersmashcove.engine.skin' call

        var look_18 = new Look(7319272, 16771264, 6273224, 3111096, 16775920, 15784096, 11839656, 13144156, 14250042, 16774372, 16771264, 13685996, 11051152, 16180936, 13941908, 12089928);
        // Inline function 'kotlin.apply' call

        var this_19 = new Skin(id, look_18, 0);
        this_19.qi_1 = look_18.qv_1;
        this_19.wh_1 = 13218906;
        this_19.l14(['parasol', 'castle', 'ball']);
        this_19.xh_1 = listOf_0(['tree', 'tree', 'pine', 'bush']);
        this_19.k14('pumpkin', '12', 'AB', new Int32Array([]), 1.0, 1.6);
        this_19.k14('hay', '1', 'D', new Int32Array([]));
        this_19.k14('tray', '12', 'C', new Int32Array([13136940]));
        this_19.di_1 = 'bunting';
        this_19.ei_1 = 14250042;
        // Inline function 'kotlin.intArrayOf' call

        var leaves = new Int32Array([14712890, 13189935, 15905594, 9067052]);
        this_19.n14(Drift_PETAL_getInstance(), 30, 0.14, leaves.slice());
        this_19.pi_1 = 12079148;
        this_19.ri_1 = 'orn_garland';
        this_19.si_1 = 14250042;
        var tmp_49 = this_19;
        // Inline function 'kotlin.intArrayOf' call

        tmp_49.ui_1 = new Int32Array([16769192]);
        var tmp_50 = this_19;
        // Inline function 'kotlin.intArrayOf' call

        tmp_50.xi_1 = new Int32Array([16747051, 16763176, 16007247, 11037768]);
        this_19.bj_1 = leaves;
        this_19.ti_1 = 14250042;
        tmp = this_19;
        break;
      case 'season-snow':
        // Inline function 'com.thanhdesign.towersmashcove.engine.skin' call

        var look_19 = get_LOOKS()[3];
        // Inline function 'kotlin.apply' call

        var this_20 = new Skin(id, look_19, 3);
        this_20.qi_1 = look_19.qv_1;
        this_20.di_1 = 'lights';
        this_20.ei_1 = 4892927;
        this_20.fi_1 = 'lights';
        this_20.gi_1 = 16763176;
        this_20.k14('gift', '123', 'AD', new Int32Array([3376383, 2935784, 10311669]));
        this_20.qi_1 = 13221304;
        this_20.n14(Drift_SNOW_getInstance(), 70, 0.05, new Int32Array([16777215]));
        this_20.pi_1 = 4161504;
        this_20.ri_1 = 'orn_bow';
        this_20.si_1 = 16054012;
        var tmp_51 = this_20;
        // Inline function 'kotlin.intArrayOf' call

        tmp_51.aj_1 = new Int32Array([16777215]);
        this_20.ti_1 = 4161504;
        tmp = this_20;
        break;
      case 'season-blossom':
        // Inline function 'com.thanhdesign.towersmashcove.engine.skin' call

        var look_20 = new Look(7324658, 16773604, 5230796, 2461903, 16777215, 16376752, 12760766, 10145934, 6276458, 16775152, 16773590, 13229302, 10335934, 16510944, 14731684, 12946006);
        // Inline function 'kotlin.apply' call

        var this_21 = new Skin(id, look_20, 0);
        this_21.qi_1 = look_20.qv_1;
        this_21.xh_1 = listOf_0(['blossom', 'blossom', 'tree', 'bush']);
        var tmp_52 = this_21;
        // Inline function 'kotlin.intArrayOf' call

        tmp_52.yh_1 = new Int32Array([16752322, 16777215]);
        this_21.l14(['castle']);
        this_21.k14('blooms', '123', 'DE', new Int32Array([16743616, 16765500]));
        this_21.di_1 = 'bunting';
        this_21.ei_1 = 16743616;
        this_21.n14(Drift_PETAL_getInstance(), 30, 0.11, new Int32Array([16752322, 16777215]));
        this_21.pi_1 = 15230618;
        this_21.ri_1 = 'orn_garland';
        this_21.si_1 = 16743616;
        var tmp_53 = this_21;
        // Inline function 'kotlin.intArrayOf' call

        tmp_53.ui_1 = new Int32Array([16770028]);
        var tmp_54 = this_21;
        // Inline function 'kotlin.intArrayOf' call

        tmp_54.bj_1 = new Int32Array([16752322, 16777215]);
        this_21.ti_1 = 16743616;
        tmp = this_21;
        break;
      default:
        tmp = null;
        break;
    }
    return tmp;
  }
  function Drift_SNOW_getInstance() {
    static_init_7();
    return Drift_SNOW_instance;
  }
  function Drift_GLOW_getInstance() {
    static_init_7();
    return Drift_GLOW_instance;
  }
  function Drift_PETAL_getInstance() {
    static_init_7();
    return Drift_PETAL_instance;
  }
  function Drift_PAPER_getInstance() {
    static_init_7();
    return Drift_PAPER_instance;
  }
  function Drift_RISE_getInstance() {
    static_init_7();
    return Drift_RISE_instance;
  }
  function Drift_WORKS_getInstance() {
    static_init_7();
    return Drift_WORKS_instance;
  }
  function Drift_MIST_getInstance() {
    static_init_7();
    return Drift_MIST_instance;
  }
  function Drift_JET_getInstance() {
    static_init_7();
    return Drift_JET_instance;
  }
  function Drift_SPARK_getInstance() {
    static_init_7();
    return Drift_SPARK_instance;
  }
  var properties_initialized_Skin_kt_wiv2hr;
  function _init_properties_Skin_kt__237au5() {
    if (!properties_initialized_Skin_kt_wiv2hr) {
      properties_initialized_Skin_kt_wiv2hr = true;
      var tmp = 0;
      var tmp_0 = get_LOOKS().length;
      // Inline function 'kotlin.arrayOfNulls' call
      var tmp_1 = Array(tmp_0);
      while (tmp < tmp_0) {
        var tmp_2 = tmp;
        tmp_1[tmp_2] = new Skin('', get_LOOKS()[tmp_2], tmp_2);
        tmp = tmp + 1 | 0;
      }
      USUAL = tmp_1;
    }
  }
  function put_1($this, v) {
    var tmp = $this.d10_1;
    var _unary__edvuaz = $this.e10_1;
    $this.e10_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = toByte(v);
  }
  function put_2($this, v) {
    var i = toRawBits(v);
    put_1($this, i);
    put_1($this, i >> 8);
    put_1($this, i >> 16);
    put_1($this, i >> 24);
  }
  function part_0($this, v) {
    return coerceIn_0(numberToInt(v * 255 + 0.5), 0, 255);
  }
  function turned$nor(k, $prof, dr, l, dy, j) {
    var p = j > 0 ? j - 1 | 0 : j;
    var q = j < (k - 1 | 0) ? j + 1 | 0 : j;
    var a = $prof[imul(q, 3)] - $prof[imul(p, 3)];
    var c = $prof[imul(q, 3) + 1 | 0] - $prof[imul(p, 3) + 1 | 0];
    // Inline function 'kotlin.math.sqrt' call
    var x = a * a + c * c;
    // Inline function 'kotlin.math.max' call
    var b = Math.sqrt(x);
    var e = 1 / Math.max(1.0E-6, b);
    return a * e * dr * l + c * e * dy * l > 0.8 ? to(c * e, -a * e) : to(dy * l, -dr * l);
  }
  function Solid() {
    this.d10_1 = new Int8Array(16800);
    this.e10_1 = 0;
    this.f10_1 = 0;
    this.g10_1 = new Int16Array(1800);
    this.h10_1 = 0;
  }
  protoOf(Solid).o14 = function (x, y, z, nx, ny, nz, u, v, su, sv, ao, kind, gloss) {
    if (this.d10_1.length < (this.e10_1 + 24 | 0))
      this.d10_1 = copyOf_2(this.d10_1, imul(this.d10_1.length, 2));
    put_2(this, x);
    put_2(this, y);
    put_2(this, z);
    put_1(this, numberToInt(nx * 127));
    put_1(this, numberToInt(ny * 127));
    put_1(this, numberToInt(nz * 127));
    put_1(this, 0);
    put_1(this, part_0(this, u));
    put_1(this, part_0(this, v));
    put_1(this, part_0(this, su / 4));
    put_1(this, part_0(this, sv / 4));
    put_1(this, part_0(this, ao));
    put_1(this, kind);
    put_1(this, gloss);
    put_1(this, 0);
    var _unary__edvuaz = this.f10_1;
    this.f10_1 = _unary__edvuaz + 1 | 0;
    return _unary__edvuaz;
  };
  protoOf(Solid).n13 = function (x, y, z, nx, ny, nz, u, v, su, sv, ao, kind, gloss, $super) {
    gloss = gloss === VOID ? 40 : gloss;
    return $super === VOID ? this.o14(x, y, z, nx, ny, nz, u, v, su, sv, ao, kind, gloss) : $super.o14.call(this, x, y, z, nx, ny, nz, u, v, su, sv, ao, kind, gloss);
  };
  protoOf(Solid).o13 = function (p, q, r) {
    if ((this.h10_1 + 3 | 0) > this.g10_1.length)
      this.g10_1 = copyOf_3(this.g10_1, imul(this.g10_1.length, 2));
    var tmp = this.g10_1;
    var _unary__edvuaz = this.h10_1;
    this.h10_1 = _unary__edvuaz + 1 | 0;
    tmp[_unary__edvuaz] = toShort(p);
    var tmp_0 = this.g10_1;
    var _unary__edvuaz_0 = this.h10_1;
    this.h10_1 = _unary__edvuaz_0 + 1 | 0;
    tmp_0[_unary__edvuaz_0] = toShort(q);
    var tmp_1 = this.g10_1;
    var _unary__edvuaz_1 = this.h10_1;
    this.h10_1 = _unary__edvuaz_1 + 1 | 0;
    tmp_1[_unary__edvuaz_1] = toShort(r);
  };
  protoOf(Solid).k10 = function (gpu) {
    var d = new Int8Array((12 + imul(this.f10_1, 24) | 0) + imul(this.h10_1, 2) | 0);
    var tmp0 = this.d10_1;
    // Inline function 'kotlin.collections.copyInto' call
    var endIndex = imul(this.f10_1, 24);
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp, d, 12, 0, endIndex);
    var o = 12 + imul(this.f10_1, 24) | 0;
    var inductionVariable = 0;
    var last = this.h10_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var _unary__edvuaz = o;
        o = _unary__edvuaz + 1 | 0;
        d[_unary__edvuaz] = toByte(this.g10_1[i]);
        var _unary__edvuaz_0 = o;
        o = _unary__edvuaz_0 + 1 | 0;
        d[_unary__edvuaz_0] = toByte(this.g10_1[i] >> 8);
      }
       while (inductionVariable < last);
    return new Shape(gpu, d, this.f10_1, this.h10_1);
  };
  protoOf(Solid).r10 = function (hx, hy, hz, bevel) {
    // Inline function 'kotlin.floatArrayOf' call
    var h = new Float32Array([hx, hy, hz]);
    var inductionVariable = 0;
    if (inductionVariable <= 2)
      do {
        var a = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.intArrayOf' call
        var indexedObject = new Int32Array([-1, 1]);
        var inductionVariable_0 = 0;
        var last = indexedObject.length;
        while (inductionVariable_0 < last) {
          var s = indexedObject[inductionVariable_0];
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var v = a === 1 ? 2 : 1;
          var u = (3 - a | 0) - v | 0;
          var first = this.f10_1;
          var p = new Float32Array(3);
          var q = new Float32Array(3);
          var inductionVariable_1 = 0;
          if (inductionVariable_1 <= 3)
            do {
              var j = inductionVariable_1;
              inductionVariable_1 = inductionVariable_1 + 1 | 0;
              var inductionVariable_2 = 0;
              if (inductionVariable_2 <= 3)
                do {
                  var i = inductionVariable_2;
                  inductionVariable_2 = inductionVariable_2 + 1 | 0;
                  p[a] = s * h[a];
                  p[u] = i === 0 ? -h[u] : i === 1 ? -h[u] + bevel : i === 2 ? h[u] - bevel : h[u];
                  p[v] = j === 0 ? -h[v] : j === 1 ? -h[v] + bevel : j === 2 ? h[v] - bevel : h[v];
                  var l = 0.0;
                  var inductionVariable_3 = 0;
                  if (inductionVariable_3 <= 2)
                    do {
                      var k = inductionVariable_3;
                      inductionVariable_3 = inductionVariable_3 + 1 | 0;
                      q[k] = coerceIn(p[k], -h[k] + bevel, h[k] - bevel);
                      p[k] = p[k] - q[k];
                      l = l + p[k] * p[k];
                    }
                     while (inductionVariable_3 <= 2);
                  // Inline function 'kotlin.math.sqrt' call
                  var x = l;
                  l = 1 / Math.sqrt(x);
                  var inductionVariable_4 = 0;
                  if (inductionVariable_4 <= 2)
                    do {
                      var k_0 = inductionVariable_4;
                      inductionVariable_4 = inductionVariable_4 + 1 | 0;
                      p[k_0] = p[k_0] * l;
                    }
                     while (inductionVariable_4 <= 2);
                  var edge = (i % 3 | 0) === 0 || (j % 3 | 0) === 0;
                  this.n13(q[0] + p[0] * bevel, q[1] + p[1] * bevel, q[2] + p[2] * bevel, p[0], p[1], p[2], (q[u] + p[u] * bevel) / h[u] * 0.5 + 0.5, (q[v] + p[v] * bevel) / h[v] * 0.5 + 0.5, 2 * h[u], 2 * h[v], edge ? 0.66 : 0.98, 0);
                }
                 while (inductionVariable_2 <= 3);
            }
             while (inductionVariable_1 <= 3);
          var flip = imul(((u + 1 | 0) % 3 | 0) === v ? 1 : -1, s) < 0;
          var inductionVariable_5 = 0;
          if (inductionVariable_5 <= 2)
            do {
              var j_0 = inductionVariable_5;
              inductionVariable_5 = inductionVariable_5 + 1 | 0;
              var inductionVariable_6 = 0;
              if (inductionVariable_6 <= 2)
                do {
                  var i_0 = inductionVariable_6;
                  inductionVariable_6 = inductionVariable_6 + 1 | 0;
                  var o = (first + imul(j_0, 4) | 0) + i_0 | 0;
                  if (flip) {
                    this.o13(o, o + 5 | 0, o + 1 | 0);
                    this.o13(o, o + 4 | 0, o + 5 | 0);
                  } else {
                    this.o13(o, o + 1 | 0, o + 5 | 0);
                    this.o13(o, o + 5 | 0, o + 4 | 0);
                  }
                }
                 while (inductionVariable_6 <= 2);
            }
             while (inductionVariable_5 <= 2);
        }
      }
       while (inductionVariable <= 2);
    return this;
  };
  protoOf(Solid).i10 = function (hx, hy, hz, bevel, $super) {
    var tmp;
    if (bevel === VOID) {
      // Inline function 'kotlin.math.min' call
      // Inline function 'kotlin.math.min' call
      var b = Math.min(hy, hz);
      // Inline function 'kotlin.math.min' call
      var b_0 = Math.min(hx, b) * 0.28;
      tmp = Math.min(0.05, b_0);
    } else {
      tmp = bevel;
    }
    bevel = tmp;
    return $super === VOID ? this.r10(hx, hy, hz, bevel) : $super.r10.call(this, hx, hy, hz, bevel);
  };
  protoOf(Solid).p14 = function (prof, seg, gloss, lid) {
    var k = prof.length / 3 | 0;
    var low = prof[1];
    var high = prof[imul(k - 1 | 0, 3) + 1 | 0];
    // Inline function 'kotlin.collections.maxOf' call
    var iterator = until(0, k).f();
    if (!iterator.g())
      throw NoSuchElementException_init_$Create$();
    var it = iterator.h();
    var maxValue = prof[imul(it, 3)];
    while (iterator.g()) {
      var it_0 = iterator.h();
      var v = prof[imul(it_0, 3)];
      // Inline function 'kotlin.comparisons.maxOf' call
      var a = maxValue;
      maxValue = Math.max(a, v);
    }
    var wide = maxValue;
    var inductionVariable = 0;
    var last = k - 1 | 0;
    if (inductionVariable < last)
      $l$loop: do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var r0 = prof[imul(i, 3)];
        var y0 = prof[imul(i, 3) + 1 | 0];
        var r1 = prof[imul(i, 3) + 3 | 0];
        var y1 = prof[imul(i, 3) + 4 | 0];
        // Inline function 'kotlin.math.abs' call
        var x = r0 - r1;
        var tmp = Math.abs(x);
        // Inline function 'kotlin.math.abs' call
        var x_0 = y0 - y1;
        if (tmp + Math.abs(x_0) < 1.0E-5)
          continue $l$loop;
        var dr = r1 - r0;
        var dy = y1 - y0;
        // Inline function 'kotlin.math.sqrt' call
        var x_1 = dr * dr + dy * dy;
        var l = 1 / Math.sqrt(x_1);
        // Inline function 'kotlin.math.abs' call
        var tmp_0 = Math.abs(dy);
        // Inline function 'kotlin.math.abs' call
        var flat = tmp_0 < Math.abs(dr) * 0.3;
        var first = this.f10_1;
        var _destruct__k2r9zo = turned$nor(k, prof, dr, l, dy, i);
        var n0 = _destruct__k2r9zo.za();
        var m0 = _destruct__k2r9zo.ab();
        var _destruct__k2r9zo_0 = turned$nor(k, prof, dr, l, dy, i + 1 | 0);
        var n1 = _destruct__k2r9zo_0.za();
        var m1 = _destruct__k2r9zo_0.ab();
        var inductionVariable_0 = 0;
        if (inductionVariable_0 <= seg)
          do {
            var j = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var a_0 = imul(j, 2) * 3.141592653589793 / seg;
            // Inline function 'kotlin.math.cos' call
            var c = Math.cos(a_0);
            // Inline function 'kotlin.math.sin' call
            var s = Math.sin(a_0);
            if (flat) {
              this.o14(c * r0, y0, s * r0, 0.0, dr < 0 ? 1.0 : -1.0, 0.0, c * r0 / wide * 0.5 + 0.5, s * r0 / wide * 0.5 + 0.5, 2 * wide, 2 * wide, prof[imul(i, 3) + 2 | 0], 2, gloss);
              this.o14(c * r1, y1, s * r1, 0.0, dr < 0 ? 1.0 : -1.0, 0.0, c * r1 / wide * 0.5 + 0.5, s * r1 / wide * 0.5 + 0.5, 2 * wide, 2 * wide, r1 < 0.01 ? 0.98 : prof[imul(i, 3) + 5 | 0], 2, gloss);
            } else {
              var tmp_1 = c * r0;
              var tmp_2 = s * r0;
              var tmp_3 = c * n0;
              var tmp_4 = s * n0;
              var tmp_5 = j / seg;
              var tmp_6 = (y0 - low) / (high - low);
              // Inline function 'kotlin.math.min' call
              var b = 2 * 3.141592653589793 * wide;
              var tmp$ret$11 = Math.min(4.0, b);
              this.o14(tmp_1, y0, tmp_2, tmp_3, m0, tmp_4, tmp_5, tmp_6, tmp$ret$11, high - low, prof[imul(i, 3) + 2 | 0], 1, gloss);
              var tmp_7 = c * r1;
              var tmp_8 = s * r1;
              var tmp_9 = c * n1;
              var tmp_10 = s * n1;
              var tmp_11 = j / seg;
              var tmp_12 = (y1 - low) / (high - low);
              // Inline function 'kotlin.math.min' call
              var b_0 = 2 * 3.141592653589793 * wide;
              var tmp$ret$12 = Math.min(4.0, b_0);
              this.o14(tmp_7, y1, tmp_8, tmp_9, m1, tmp_10, tmp_11, tmp_12, tmp$ret$12, high - low, prof[imul(i, 3) + 5 | 0], 1, gloss);
            }
          }
           while (!(j === seg));
        var inductionVariable_1 = 0;
        if (inductionVariable_1 < seg)
          do {
            var j_0 = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            var o = first + imul(j_0, 2) | 0;
            this.o13(o, o + 1 | 0, o + 3 | 0);
            this.o13(o, o + 3 | 0, o + 2 | 0);
          }
           while (inductionVariable_1 < seg);
      }
       while (inductionVariable < last);
    return this;
  };
  protoOf(Solid).s10 = function (prof, seg, gloss, lid, $super) {
    seg = seg === VOID ? 22 : seg;
    gloss = gloss === VOID ? 40 : gloss;
    lid = lid === VOID ? 0.9 : lid;
    return $super === VOID ? this.p14(prof, seg, gloss, lid) : $super.p14.call(this, prof, seg, gloss, lid);
  };
  protoOf(Solid).j10 = function (r, hy) {
    // Inline function 'kotlin.math.min' call
    // Inline function 'kotlin.math.min' call
    var b = Math.min(r, hy) * 0.3;
    var e = Math.min(0.05, b);
    var g = e * 0.3;
    // Inline function 'kotlin.floatArrayOf' call
    var tmp$ret$2 = new Float32Array([0.0, -hy, 0.7, r - e, -hy, 0.6, r - g, -hy + g, 0.62, r, -hy + e, 0.74, r, hy - e, 0.95, r - g, hy - g, 0.8, r - e, hy, 0.8, 0.0, hy, 0.98]);
    return this.s10(tmp$ret$2, r > 0.5 ? 30 : 20);
  };
  protoOf(Solid).r13 = function (r) {
    var p = new Float32Array(33);
    var inductionVariable = 0;
    if (inductionVariable <= 10)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a = (i / 10.0 - 0.5) * 3.141592653589793;
        var tmp = imul(i, 3);
        // Inline function 'kotlin.math.cos' call
        // Inline function 'kotlin.math.max' call
        var b = Math.cos(a) * r;
        p[tmp] = Math.max(0.0, b);
        var tmp_0 = imul(i, 3) + 1 | 0;
        // Inline function 'kotlin.math.sin' call
        p[tmp_0] = Math.sin(a) * r;
        p[imul(i, 3) + 2 | 0] = 0.72 + 0.28 * i / 10.0;
      }
       while (inductionVariable <= 10);
    var k = 11;
    var seg = 18;
    var inductionVariable_0 = 0;
    if (inductionVariable_0 < k)
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var inductionVariable_1 = 0;
        if (inductionVariable_1 <= seg)
          do {
            var j = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            var a_0 = imul(j, 2) * 3.141592653589793 / seg;
            // Inline function 'kotlin.math.cos' call
            var c = Math.cos(a_0);
            // Inline function 'kotlin.math.sin' call
            var s = Math.sin(a_0);
            this.o14(c * p[imul(i_0, 3)], p[imul(i_0, 3) + 1 | 0], s * p[imul(i_0, 3)], c * p[imul(i_0, 3)] / r, p[imul(i_0, 3) + 1 | 0] / r, s * p[imul(i_0, 3)] / r, j / seg, i_0 / 10.0, 1.0, 1.0, p[imul(i_0, 3) + 2 | 0], 1, 200);
          }
           while (!(j === seg));
      }
       while (inductionVariable_0 < k);
    var inductionVariable_2 = 0;
    var last = k - 1 | 0;
    if (inductionVariable_2 < last)
      do {
        var i_1 = inductionVariable_2;
        inductionVariable_2 = inductionVariable_2 + 1 | 0;
        var inductionVariable_3 = 0;
        if (inductionVariable_3 < seg)
          do {
            var j_0 = inductionVariable_3;
            inductionVariable_3 = inductionVariable_3 + 1 | 0;
            var o = imul(i_1, seg + 1 | 0) + j_0 | 0;
            this.o13(o, (o + seg | 0) + 1 | 0, (o + seg | 0) + 2 | 0);
            this.o13(o, (o + seg | 0) + 2 | 0, o + 1 | 0);
          }
           while (inductionVariable_3 < seg);
      }
       while (inductionVariable_2 < last);
    return this;
  };
  protoOf(Solid).q13 = function (seg, rings, uneven) {
    var inductionVariable = 0;
    if (inductionVariable <= rings)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var inductionVariable_0 = 0;
        if (inductionVariable_0 <= seg)
          do {
            var j = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var a = imul(j, 2) * 3.141592653589793 / seg;
            var t = i / rings;
            // Inline function 'kotlin.math.sin' call
            var x = a * 3 + 1;
            var tmp = Math.sin(x) * 0.6;
            // Inline function 'kotlin.math.sin' call
            var x_0 = a * 5 + 2.4;
            var w = 1 + uneven * (tmp + Math.sin(x_0) * 0.4);
            var r = (1 - t) * w;
            var y = 1 - (1 - t) * (1 - t);
            // Inline function 'kotlin.math.cos' call
            var nx = Math.cos(a);
            // Inline function 'kotlin.math.sin' call
            var nz = Math.sin(a);
            var up = 0.35 + t * 1.6;
            // Inline function 'kotlin.math.sqrt' call
            var x_1 = 1 + up * up;
            var l = 1 / Math.sqrt(x_1);
            this.o14(nx * r, y, nz * r, nx * l, up * l, nz * l, 0.0, t, 1.0, 4.0, 0.75 + 0.25 * t, 0, 10);
          }
           while (!(j === seg));
      }
       while (!(i === rings));
    var inductionVariable_1 = 0;
    if (inductionVariable_1 < rings)
      do {
        var i_0 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var inductionVariable_2 = 0;
        if (inductionVariable_2 < seg)
          do {
            var j_0 = inductionVariable_2;
            inductionVariable_2 = inductionVariable_2 + 1 | 0;
            var o = imul(i_0, seg + 1 | 0) + j_0 | 0;
            this.o13(o, (o + seg | 0) + 1 | 0, (o + seg | 0) + 2 | 0);
            this.o13(o, (o + seg | 0) + 2 | 0, o + 1 | 0);
          }
           while (inductionVariable_2 < seg);
      }
       while (inductionVariable_1 < rings);
    return this;
  };
  protoOf(Solid).p13 = function (seg, rings, uneven, $super) {
    seg = seg === VOID ? 28 : seg;
    rings = rings === VOID ? 7 : rings;
    uneven = uneven === VOID ? 0.12 : uneven;
    return $super === VOID ? this.q13(seg, rings, uneven) : $super.q13.call(this, seg, rings, uneven);
  };
  function next($this) {
    $this.zu_1 = add($this.zu_1, new Long(2135587861, -1640531527));
    return $this.zu_1;
  }
  function SplittableRandom(seed) {
    this.zu_1 = seed;
  }
  protoOf(SplittableRandom).q14 = function () {
    var z = next(this);
    z = multiply(bitwiseXor(z, shiftRightUnsigned(z, 30)), new Long(484763065, -1084733587));
    z = multiply(bitwiseXor(z, shiftRightUnsigned(z, 27)), new Long(321982955, -1798288965));
    return bitwiseXor(z, shiftRightUnsigned(z, 31));
  };
  protoOf(SplittableRandom).q8 = function () {
    var z = next(this);
    z = multiply(bitwiseXor(z, shiftRightUnsigned(z, 33)), new Long(2039940597, 1655298541));
    return convertToInt(shiftRightUnsigned(multiply(bitwiseXor(z, shiftRightUnsigned(z, 28)), new Long(-930335309, -886779739)), 32));
  };
  protoOf(SplittableRandom).q = function (bound) {
    var r = this.q8();
    var m = bound - 1 | 0;
    if ((bound & m) === 0)
      return r & m;
    var u = r >>> 1 | 0;
    while (true) {
      r = u % bound | 0;
      if (((u + m | 0) - r | 0) >= 0)
        return r;
      u = this.q8() >>> 1 | 0;
    }
  };
  protoOf(SplittableRandom).k9 = function () {
    var tmp0 = shiftRightUnsigned(this.q14(), 11);
    // Inline function 'kotlin.Long.times' call
    var other = 1.1102230246251565E-16;
    return toNumber(tmp0) * other;
  };
  protoOf(SplittableRandom).av = function () {
    return this.k9();
  };
  protoOf(SplittableRandom).iw = function () {
    return this.q8() < 0;
  };
  function ByteReader(d, at) {
    at = at === VOID ? 0 : at;
    this.r14_1 = d;
    this.s14_1 = at;
  }
  protoOf(ByteReader).t14 = function () {
    var _unary__edvuaz = this.s14_1;
    this.s14_1 = _unary__edvuaz + 1 | 0;
    return this.r14_1[_unary__edvuaz];
  };
  protoOf(ByteReader).u14 = function () {
    var _unary__edvuaz = this.s14_1;
    this.s14_1 = _unary__edvuaz + 1 | 0;
    return this.r14_1[_unary__edvuaz] & 255;
  };
  protoOf(ByteReader).v14 = function () {
    return toShort(this.u14() << 8 | this.u14());
  };
  protoOf(ByteReader).w14 = function () {
    return this.v14() & 65535;
  };
  var static_init_called_8;
  function static_init_8() {
    if (static_init_called_8)
      return Unit_instance;
    static_init_called_8 = true;
    Mat_WOOD_instance = new Mat('WOOD', 0, 2.2, 0.62);
    Mat_PLANK_instance = new Mat('PLANK', 1, 2.0, 0.62);
    Mat_CAN_instance = new Mat('CAN', 2, 1.7, 0.55);
    Mat_STONE_instance = new Mat('STONE', 3, 5.2, 0.72);
    Mat_GLASS_instance = new Mat('GLASS', 4, 2.4, 0.45, 5.0);
    Mat_ICE_instance = new Mat('ICE', 5, 2.2, 0.09, 24.0);
    Mat_TNT_instance = new Mat('TNT', 6, 2.2, 0.62, 6.0);
    Mat_STEEL_instance = new Mat('STEEL', 7, 9.0, 0.55);
    Mat_CUBE_instance = new Mat('CUBE', 8, 3.4, 0.66);
    Mat_FRIEND_instance = new Mat('FRIEND', 9, 4.5, 0.95);
    if (Companion_instance_19 == null) {
      Companion_instance_0;
      new Companion_19();
    }
  }
  var Mat_WOOD_instance;
  var Mat_PLANK_instance;
  var Mat_CAN_instance;
  var Mat_STONE_instance;
  var Mat_GLASS_instance;
  var Mat_ICE_instance;
  var Mat_TNT_instance;
  var Mat_STEEL_instance;
  var Mat_CUBE_instance;
  var Mat_FRIEND_instance;
  function Companion_19() {
    Companion_instance_19 = this;
    var tmp = this;
    // Inline function 'kotlin.collections.toTypedArray' call
    var this_0 = get_entries_2();
    tmp.jy_1 = copyToArray(this_0);
  }
  var Companion_instance_19;
  function Companion_getInstance_19() {
    static_init_8();
    return Companion_instance_19;
  }
  function values_2() {
    static_init_8();
    return [Mat_WOOD_getInstance(), Mat_PLANK_getInstance(), Mat_CAN_getInstance(), Mat_STONE_getInstance(), Mat_GLASS_getInstance(), Mat_ICE_getInstance(), Mat_TNT_getInstance(), Mat_STEEL_getInstance(), Mat_CUBE_getInstance(), Mat_FRIEND_getInstance()];
  }
  function get_entries_2() {
    static_init_8();
    if ($ENTRIES_2 == null)
      $ENTRIES_2 = enumEntries(values_2());
    return $ENTRIES_2;
  }
  var $ENTRIES_2;
  function Mat(name, ordinal, density, friction, shatters) {
    shatters = shatters === VOID ? 0.0 : shatters;
    Enum.call(this, name, ordinal);
    this.z14_1 = density;
    this.a15_1 = friction;
    this.b15_1 = shatters;
  }
  function Book(d) {
    this.cl_1 = d;
    this.dl_1 = new ByteReader(this.cl_1);
    this.el_1 = this.dl_1.w14();
    var tmp = this;
    var tmp_0 = 0;
    var tmp_1 = this.el_1;
    var tmp_2 = new Int32Array(tmp_1);
    while (tmp_0 < tmp_1) {
      tmp_2[tmp_0] = this.dl_1.w14() << 16 | this.dl_1.w14();
      tmp_0 = tmp_0 + 1 | 0;
    }
    tmp.fl_1 = tmp_2;
  }
  protoOf(Book).qq = function (i) {
    return this.cl_1[this.fl_1[i]] & 3;
  };
  protoOf(Book).gl = function (i) {
    return Pack_instance.c15(new ByteReader(this.cl_1, this.fl_1[i]));
  };
  function Pack() {
  }
  protoOf(Pack).c15 = function (r) {
    var hard = r.u14();
    var balls = r.u14();
    var spin = r.t14();
    var sway = r.w14();
    var seed = r.w14();
    // Inline function 'kotlin.collections.List' call
    // Inline function 'kotlin.collections.MutableList' call
    var size = r.u14();
    var list = ArrayList_init_$Create$_0(size);
    // Inline function 'kotlin.repeat' call
    var inductionVariable = 0;
    if (inductionVariable < size)
      do {
        var index = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var round = r.u14() === 1;
        var tmp$ret$4 = new Stand(round, r.v14(), r.v14(), r.v14(), r.v14(), r.v14());
        list.e(tmp$ret$4);
      }
       while (inductionVariable < size);
    var stands = list;
    // Inline function 'kotlin.collections.List' call
    // Inline function 'kotlin.collections.MutableList' call
    var size_0 = r.u14();
    var list_0 = ArrayList_init_$Create$_0(size_0);
    // Inline function 'kotlin.repeat' call
    var inductionVariable_0 = 0;
    if (inductionVariable_0 < size_0)
      do {
        var index_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var a = r.u14();
        // Inline function 'kotlin.intArrayOf' call
        var tmp$ret$9 = new Int32Array([a / 4 | 0, a % 4 | 0, r.w14(), r.w14(), r.w14()]);
        list_0.e(tmp$ret$9);
      }
       while (inductionVariable_0 < size_0);
    var kinds = list_0;
    // Inline function 'kotlin.collections.List' call
    // Inline function 'kotlin.collections.MutableList' call
    var size_1 = r.u14();
    var list_1 = ArrayList_init_$Create$_0(size_1);
    // Inline function 'kotlin.repeat' call
    var inductionVariable_1 = 0;
    if (inductionVariable_1 < size_1)
      do {
        var index_1 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var k = kinds.n(r.u14());
        var c = r.w14();
        var tmp$ret$15 = new Piece(Companion_getInstance_19().jy_1[k[0]], (c / 24 | 0) - 1 | 0, k[1], k[2], k[3], k[4], r.v14(), r.v14(), r.v14(), c % 24 | 0);
        list_1.e(tmp$ret$15);
      }
       while (inductionVariable_1 < size_1);
    var pieces = list_1;
    return new Level(stands, pieces, balls, hard, spin, sway, seed);
  };
  var Pack_instance;
  function Pack_getInstance() {
    return Pack_instance;
  }
  function mark$add(h, v) {
    var inductionVariable = 0;
    var last = v.length;
    while (inductionVariable < last) {
      var x = v[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      h._v = imul(h._v, 31) + x | 0;
    }
  }
  function Level(stands, pieces, balls, hard, spin, sway, seed) {
    hard = hard === VOID ? 0 : hard;
    spin = spin === VOID ? 0 : spin;
    sway = sway === VOID ? 0 : sway;
    seed = seed === VOID ? 1 : seed;
    this.pg_1 = stands;
    this.qg_1 = pieces;
    this.rg_1 = balls;
    this.sg_1 = hard;
    this.tg_1 = spin;
    this.ug_1 = sway;
    this.vg_1 = seed;
  }
  protoOf(Level).ip = function () {
    var h = {_v: 17};
    var _iterator__ex2g4s = this.pg_1.f();
    while (_iterator__ex2g4s.g()) {
      var s = _iterator__ex2g4s.h();
      mark$add(h, new Int32Array([s.l10_1 ? 1 : 0, s.m10_1, s.n10_1, s.o10_1, s.p10_1, s.q10_1]));
    }
    var _iterator__ex2g4s_0 = this.qg_1.f();
    while (_iterator__ex2g4s_0.g()) {
      var p = _iterator__ex2g4s_0.h();
      mark$add(h, new Int32Array([p.gd_1.r1_1, p.hd_1, p.id_1, p.jd_1, p.kd_1, p.ld_1, p.md_1, p.nd_1, p.od_1, p.pd_1]));
    }
    mark$add(h, new Int32Array([this.tg_1, this.ug_1]));
    return h._v;
  };
  function Piece(mat, color, shape, hx, hy, hz, x, y, z, yaw) {
    yaw = yaw === VOID ? 0 : yaw;
    this.gd_1 = mat;
    this.hd_1 = color;
    this.id_1 = shape;
    this.jd_1 = hx;
    this.kd_1 = hy;
    this.ld_1 = hz;
    this.md_1 = x;
    this.nd_1 = y;
    this.od_1 = z;
    this.pd_1 = yaw;
  }
  protoOf(Piece).d15 = function () {
    return this.id_1 === 1 ? 6.283185307179586 * this.jd_1 * this.jd_1 * this.kd_1 / 1000000.0 : 8.0 * this.jd_1 * this.kd_1 * this.ld_1 / 1000000.0;
  };
  protoOf(Piece).e15 = function () {
    return this.d15() * this.gd_1.z14_1;
  };
  function Stand(round, x, top, z, hx, hz) {
    this.l10_1 = round;
    this.m10_1 = x;
    this.n10_1 = top;
    this.o10_1 = z;
    this.p10_1 = hx;
    this.q10_1 = hz;
  }
  function Turn() {
    Turn_instance = this;
    this.f15_1 = 0.25881904510252074;
    this.g15_1 = 0.49999999999999994;
    this.h15_1 = 0.7071067811865476;
    this.i15_1 = 0.8660254037844386;
    this.j15_1 = 0.9659258262890683;
    var tmp = this;
    // Inline function 'kotlin.doubleArrayOf' call
    tmp.k15_1 = new Float64Array([0.0, 0.25881904510252074, 0.49999999999999994, 0.7071067811865476, 0.8660254037844386, 0.9659258262890683, 1.0, 0.9659258262890683, 0.8660254037844386, 0.7071067811865476, 0.49999999999999994, 0.25881904510252074, 0.0, -0.25881904510252074, -0.49999999999999994, -0.7071067811865476, -0.8660254037844386, -0.9659258262890683, -1.0, -0.9659258262890683, -0.8660254037844386, -0.7071067811865476, -0.49999999999999994, -0.25881904510252074]);
  }
  protoOf(Turn).l15 = function (k) {
    // Inline function 'kotlin.mod' call
    var r = k % 24 | 0;
    var tmp$ret$0 = r + (24 & ((r ^ 24) & (r | (-r | 0))) >> 31) | 0;
    return this.k15_1[tmp$ret$0];
  };
  protoOf(Turn).m15 = function (k) {
    // Inline function 'kotlin.mod' call
    var r = (k + 6 | 0) % 24 | 0;
    var tmp$ret$0 = r + (24 & ((r ^ 24) & (r | (-r | 0))) >> 31) | 0;
    return this.k15_1[tmp$ret$0];
  };
  var Turn_instance;
  function Turn_getInstance() {
    if (Turn_instance == null)
      new Turn();
    return Turn_instance;
  }
  function Mat_WOOD_getInstance() {
    static_init_8();
    return Mat_WOOD_instance;
  }
  function Mat_PLANK_getInstance() {
    static_init_8();
    return Mat_PLANK_instance;
  }
  function Mat_CAN_getInstance() {
    static_init_8();
    return Mat_CAN_instance;
  }
  function Mat_STONE_getInstance() {
    static_init_8();
    return Mat_STONE_instance;
  }
  function Mat_GLASS_getInstance() {
    static_init_8();
    return Mat_GLASS_instance;
  }
  function Mat_ICE_getInstance() {
    static_init_8();
    return Mat_ICE_instance;
  }
  function Mat_TNT_getInstance() {
    static_init_8();
    return Mat_TNT_instance;
  }
  function Mat_STEEL_getInstance() {
    static_init_8();
    return Mat_STEEL_instance;
  }
  function Mat_CUBE_getInstance() {
    static_init_8();
    return Mat_CUBE_instance;
  }
  function Mat_FRIEND_getInstance() {
    static_init_8();
    return Mat_FRIEND_instance;
  }
  function wakeNear($this, i) {
    var r = 1.0 + $this.n15(i);
    var inductionVariable = 0;
    var last = $this.sd_1;
    if (inductionVariable < last)
      do {
        var j = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if ($this.td_1[j] && $this.qe_1[j]) {
          var q = r + $this.n15(j);
          var a = $this.yd_1[j] - $this.yd_1[i];
          var b = $this.zd_1[j] - $this.zd_1[i];
          var c = $this.ae_1[j] - $this.ae_1[i];
          if (a * a + b * b + c * c < q * q) {
            $this.o15(j);
          }
        }
      }
       while (inductionVariable < last);
  }
  function axes($this, i) {
    var a = $this.be_1[i];
    var b = $this.ce_1[i];
    var c = $this.de_1[i];
    var d = $this.ee_1[i];
    var o = imul(i, 9);
    var r = $this.we_1;
    r[o] = 1 - 2 * (b * b + c * c);
    r[o + 1 | 0] = 2 * (a * b + d * c);
    r[o + 2 | 0] = 2 * (a * c - d * b);
    r[o + 3 | 0] = 2 * (a * b - d * c);
    r[o + 4 | 0] = 1 - 2 * (a * a + c * c);
    r[o + 5 | 0] = 2 * (b * c + d * a);
    r[o + 6 | 0] = 2 * (a * c + d * b);
    r[o + 7 | 0] = 2 * (b * c - d * a);
    r[o + 8 | 0] = 1 - 2 * (a * a + b * b);
  }
  function inertia($this, i) {
    var o = imul(i, 9);
    var r = $this.we_1;
    var a = $this.me_1[imul(i, 3)];
    var b = $this.me_1[imul(i, 3) + 1 | 0];
    var c = $this.me_1[imul(i, 3) + 2 | 0];
    var k = imul(i, 6);
    $this.xe_1[k] = r[o] * r[o] * a + r[o + 3 | 0] * r[o + 3 | 0] * b + r[o + 6 | 0] * r[o + 6 | 0] * c;
    $this.xe_1[k + 1 | 0] = r[o] * r[o + 1 | 0] * a + r[o + 3 | 0] * r[o + 4 | 0] * b + r[o + 6 | 0] * r[o + 7 | 0] * c;
    $this.xe_1[k + 2 | 0] = r[o] * r[o + 2 | 0] * a + r[o + 3 | 0] * r[o + 5 | 0] * b + r[o + 6 | 0] * r[o + 8 | 0] * c;
    $this.xe_1[k + 3 | 0] = r[o + 1 | 0] * r[o + 1 | 0] * a + r[o + 4 | 0] * r[o + 4 | 0] * b + r[o + 7 | 0] * r[o + 7 | 0] * c;
    $this.xe_1[k + 4 | 0] = r[o + 1 | 0] * r[o + 2 | 0] * a + r[o + 4 | 0] * r[o + 5 | 0] * b + r[o + 7 | 0] * r[o + 8 | 0] * c;
    $this.xe_1[k + 5 | 0] = r[o + 2 | 0] * r[o + 2 | 0] * a + r[o + 5 | 0] * r[o + 5 | 0] * b + r[o + 8 | 0] * r[o + 8 | 0] * c;
  }
  function Touch(room) {
    this.p15_1 = room;
    this.q15_1 = 0;
    this.r15_1 = new Int32Array(this.p15_1);
    this.s15_1 = new Int32Array(this.p15_1);
    this.t15_1 = new Int32Array(this.p15_1);
    this.u15_1 = new Float64Array(this.p15_1);
    this.v15_1 = new Float64Array(this.p15_1);
    this.w15_1 = new Float64Array(this.p15_1);
    this.x15_1 = new Float64Array(this.p15_1);
    this.y15_1 = new Float64Array(this.p15_1);
    this.z15_1 = new Float64Array(imul(this.p15_1, 6));
    this.a16_1 = new Float64Array(imul(imul(this.p15_1, 4), 39));
    this.b16_1 = new Float64Array(imul(this.p15_1, 4));
    this.c16_1 = new Float64Array(imul(this.p15_1, 4));
    this.d16_1 = new Float64Array(imul(this.p15_1, 4));
    this.e16_1 = new Float64Array(imul(this.p15_1, 4));
    this.f16_1 = new Float64Array(imul(this.p15_1, 4));
    this.g16_1 = new Float64Array(imul(this.p15_1, 4));
    this.h16_1 = new Float64Array(imul(imul(this.p15_1, 4), 3));
  }
  function bounds($this, i, dt) {
    var o = imul(i, 9);
    var r = $this.we_1;
    var ex;
    var ey;
    var ez;
    switch ($this.ud_1[i]) {
      case 0:
        // Inline function 'kotlin.math.abs' call

        var x = r[o];
        var tmp = Math.abs(x) * $this.vd_1[i];
        // Inline function 'kotlin.math.abs' call

        var x_0 = r[o + 3 | 0];
        var tmp_0 = tmp + Math.abs(x_0) * $this.wd_1[i];
        // Inline function 'kotlin.math.abs' call

        var x_1 = r[o + 6 | 0];
        ex = tmp_0 + Math.abs(x_1) * $this.xd_1[i];
        // Inline function 'kotlin.math.abs' call

        var x_2 = r[o + 1 | 0];
        var tmp_1 = Math.abs(x_2) * $this.vd_1[i];
        // Inline function 'kotlin.math.abs' call

        var x_3 = r[o + 4 | 0];
        var tmp_2 = tmp_1 + Math.abs(x_3) * $this.wd_1[i];
        // Inline function 'kotlin.math.abs' call

        var x_4 = r[o + 7 | 0];
        ey = tmp_2 + Math.abs(x_4) * $this.xd_1[i];
        // Inline function 'kotlin.math.abs' call

        var x_5 = r[o + 2 | 0];
        var tmp_3 = Math.abs(x_5) * $this.vd_1[i];
        // Inline function 'kotlin.math.abs' call

        var x_6 = r[o + 5 | 0];
        var tmp_4 = tmp_3 + Math.abs(x_6) * $this.wd_1[i];
        // Inline function 'kotlin.math.abs' call

        var x_7 = r[o + 8 | 0];
        ez = tmp_4 + Math.abs(x_7) * $this.xd_1[i];
        break;
      case 1:
        var a = r[o + 3 | 0];
        var b = r[o + 4 | 0];
        var c = r[o + 5 | 0];
        // Inline function 'kotlin.math.abs' call

        var tmp_5 = Math.abs(a) * $this.wd_1[i];
        var tmp_6 = $this.vd_1[i];
        // Inline function 'kotlin.math.max' call

        var b_0 = 1 - a * a;
        // Inline function 'kotlin.math.sqrt' call

        var x_8 = Math.max(0.0, b_0);
        ex = tmp_5 + tmp_6 * Math.sqrt(x_8);
        // Inline function 'kotlin.math.abs' call

        var tmp_7 = Math.abs(b) * $this.wd_1[i];
        var tmp_8 = $this.vd_1[i];
        // Inline function 'kotlin.math.max' call

        var b_1 = 1 - b * b;
        // Inline function 'kotlin.math.sqrt' call

        var x_9 = Math.max(0.0, b_1);
        ey = tmp_7 + tmp_8 * Math.sqrt(x_9);
        // Inline function 'kotlin.math.abs' call

        var tmp_9 = Math.abs(c) * $this.wd_1[i];
        var tmp_10 = $this.vd_1[i];
        // Inline function 'kotlin.math.max' call

        var b_2 = 1 - c * c;
        // Inline function 'kotlin.math.sqrt' call

        var x_10 = Math.max(0.0, b_2);
        ez = tmp_9 + tmp_10 * Math.sqrt(x_10);
        break;
      default:
        ex = $this.vd_1[i];
        ey = $this.vd_1[i];
        ez = $this.vd_1[i];
        break;
    }
    var m = 0.03 + ($this.ud_1[i] === 2 ? dt * 2 : 0.0);
    $this.ef_1[i] = $this.yd_1[i] - ex - m;
    $this.ff_1[i] = $this.yd_1[i] + ex + m;
    $this.gf_1[i] = $this.zd_1[i] - ey - m;
    $this.hf_1[i] = $this.zd_1[i] + ey + m;
    $this.if_1[i] = $this.ae_1[i] - ez - m;
    $this.jf_1[i] = $this.ae_1[i] + ez + m;
  }
  function collide($this, all) {
    var m = 0;
    var inductionVariable = 0;
    var last = $this.lf_1;
    if (inductionVariable < last)
      do {
        var k = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var i = $this.kf_1[k];
        if (i < $this.sd_1 && $this.td_1[i]) {
          var _unary__edvuaz = m;
          m = _unary__edvuaz + 1 | 0;
          $this.kf_1[_unary__edvuaz] = i;
        }
      }
       while (inductionVariable < last);
    var had = booleanArray($this.sd_1);
    var inductionVariable_0 = 0;
    var last_0 = m;
    if (inductionVariable_0 < last_0)
      do {
        var k_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        had[$this.kf_1[k_0]] = true;
      }
       while (inductionVariable_0 < last_0);
    var inductionVariable_1 = 0;
    var last_1 = $this.sd_1;
    if (inductionVariable_1 < last_1)
      do {
        var i_0 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        if ($this.td_1[i_0] && !had[i_0]) {
          var _unary__edvuaz_0 = m;
          m = _unary__edvuaz_0 + 1 | 0;
          $this.kf_1[_unary__edvuaz_0] = i_0;
        }
      }
       while (inductionVariable_1 < last_1);
    $this.lf_1 = m;
    var inductionVariable_2 = 0;
    var last_2 = m;
    if (inductionVariable_2 < last_2)
      do {
        var k_1 = inductionVariable_2;
        inductionVariable_2 = inductionVariable_2 + 1 | 0;
        bounds($this, $this.kf_1[k_1], 0.0);
      }
       while (inductionVariable_2 < last_2);
    var inductionVariable_3 = 1;
    var last_3 = m;
    if (inductionVariable_3 < last_3)
      do {
        var k_2 = inductionVariable_3;
        inductionVariable_3 = inductionVariable_3 + 1 | 0;
        var i_1 = $this.kf_1[k_2];
        var v = $this.ef_1[i_1];
        var j = k_2 - 1 | 0;
        while (j >= 0 && ($this.ef_1[$this.kf_1[j]] > v || ($this.ef_1[$this.kf_1[j]] === v && $this.kf_1[j] > i_1))) {
          $this.kf_1[j + 1 | 0] = $this.kf_1[j];
          j = j - 1 | 0;
        }
        $this.kf_1[j + 1 | 0] = i_1;
      }
       while (inductionVariable_3 < last_3);
    var t = $this.nf_1;
    t.q15_1 = 0;
    var woke = false;
    var inductionVariable_4 = 0;
    var last_4 = m;
    if (inductionVariable_4 < last_4)
      do {
        var k_3 = inductionVariable_4;
        inductionVariable_4 = inductionVariable_4 + 1 | 0;
        var i_2 = $this.kf_1[k_3];
        var top = $this.ff_1[i_2];
        var inductionVariable_5 = k_3 + 1 | 0;
        var last_5 = m;
        if (inductionVariable_5 < last_5)
          $l$loop_3: do {
            var l = inductionVariable_5;
            inductionVariable_5 = inductionVariable_5 + 1 | 0;
            var j_0 = $this.kf_1[l];
            if ($this.ef_1[j_0] > top)
              break $l$loop_3;
            if ($this.gf_1[i_2] > $this.hf_1[j_0] || $this.gf_1[j_0] > $this.hf_1[i_2] || $this.if_1[i_2] > $this.jf_1[j_0] || $this.if_1[j_0] > $this.jf_1[i_2])
              continue $l$loop_3;
            var fi = $this.le_1[i_2] === 0.0;
            var fj = $this.le_1[j_0] === 0.0;
            if (fi && fj)
              continue $l$loop_3;
            if (!all && (fi || $this.qe_1[i_2]) && (fj || $this.qe_1[j_0]))
              continue $l$loop_3;
            // Inline function 'kotlin.math.min' call
            var a = Math.min(i_2, j_0);
            // Inline function 'kotlin.math.max' call
            var b = Math.max(i_2, j_0);
            $this.qf_1 = 0;
            meet($this, a, b);
            if ($this.qf_1 === 0)
              continue $l$loop_3;
            if (!all && ($this.qe_1[a] || $this.qe_1[b])) {
              $this.o15(a);
              $this.o15(b);
              woke = true;
            }
            if (t.q15_1 < t.p15_1) {
              keep_0($this, t, a, b);
            }
          }
           while (inductionVariable_5 < last_5);
      }
       while (inductionVariable_4 < last_4);
    return woke;
  }
  function keep_0($this, t, a, b) {
    var _unary__edvuaz = t.q15_1;
    t.q15_1 = _unary__edvuaz + 1 | 0;
    var c = _unary__edvuaz;
    t.r15_1[c] = a;
    t.s15_1[c] = b;
    t.u15_1[c] = $this.rf_1;
    t.v15_1[c] = $this.sf_1;
    t.w15_1[c] = $this.tf_1;
    // Inline function 'kotlin.math.sqrt' call
    var x = $this.ne_1[a] * $this.ne_1[b];
    var tmp$ret$0 = Math.sqrt(x);
    t.x15_1[c] = tmp$ret$0;
    var tmp0 = $this.oe_1[a];
    // Inline function 'kotlin.math.max' call
    var b_0 = $this.oe_1[b];
    var tmp$ret$1 = Math.max(tmp0, b_0);
    t.y15_1[c] = tmp$ret$1;
    if ($this.qf_1 > 4) {
      reduce($this);
    }
    t.t15_1[c] = $this.qf_1;
    var ax;
    var ay;
    var az;
    // Inline function 'kotlin.math.abs' call
    var x_0 = $this.rf_1;
    if (Math.abs(x_0) > 0.7) {
      ax = $this.sf_1;
      ay = -$this.rf_1;
      az = 0.0;
    } else {
      ax = 0.0;
      ay = $this.tf_1;
      az = -$this.sf_1;
    }
    // Inline function 'kotlin.math.sqrt' call
    var x_1 = ax * ax + ay * ay + az * az;
    var l = 1 / Math.sqrt(x_1);
    ax = ax * l;
    ay = ay * l;
    az = az * l;
    var bx = $this.sf_1 * az - $this.tf_1 * ay;
    var by = $this.tf_1 * ax - $this.rf_1 * az;
    var bz = $this.rf_1 * ay - $this.sf_1 * ax;
    var g = imul(c, 6);
    t.z15_1[g] = ax;
    t.z15_1[g + 1 | 0] = ay;
    t.z15_1[g + 2 | 0] = az;
    t.z15_1[g + 3 | 0] = bx;
    t.z15_1[g + 4 | 0] = by;
    t.z15_1[g + 5 | 0] = bz;
    var was = $this.pf_1[imul(a, $this.rd_1) + b | 0];
    var o = $this.of_1;
    var oa = imul(a, 9);
    var r = $this.we_1;
    var inductionVariable = 0;
    var last = $this.qf_1;
    if (inductionVariable < last)
      do {
        var q = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var p = imul(c, 4) + q | 0;
        var px = $this.uf_1[imul(q, 4)];
        var py = $this.uf_1[imul(q, 4) + 1 | 0];
        var pz = $this.uf_1[imul(q, 4) + 2 | 0];
        t.b16_1[p] = $this.uf_1[imul(q, 4) + 3 | 0];
        t.c16_1[p] = 0.0;
        t.d16_1[p] = 0.0;
        t.e16_1[p] = 0.0;
        t.f16_1[p] = 0.0;
        var rx = px - $this.yd_1[a];
        var ry = py - $this.zd_1[a];
        var rz = pz - $this.ae_1[a];
        var sx = px - $this.yd_1[b];
        var sy = py - $this.zd_1[b];
        var sz = pz - $this.ae_1[b];
        var w = imul(p, 39);
        arm($this, t.a16_1, w, a, b, rx, ry, rz, sx, sy, sz, $this.rf_1, $this.sf_1, $this.tf_1);
        arm($this, t.a16_1, w + 13 | 0, a, b, rx, ry, rz, sx, sy, sz, ax, ay, az);
        arm($this, t.a16_1, w + 26 | 0, a, b, rx, ry, rz, sx, sy, sz, bx, by, bz);
        var lx = rx * r[oa] + ry * r[oa + 1 | 0] + rz * r[oa + 2 | 0];
        var ly = rx * r[oa + 3 | 0] + ry * r[oa + 4 | 0] + rz * r[oa + 5 | 0];
        var lz = rx * r[oa + 6 | 0] + ry * r[oa + 7 | 0] + rz * r[oa + 8 | 0];
        t.h16_1[imul(p, 3)] = lx;
        t.h16_1[imul(p, 3) + 1 | 0] = ly;
        t.h16_1[imul(p, 3) + 2 | 0] = lz;
        if ((0 <= was ? was < o.q15_1 : false) && o.r15_1[was] === a && o.s15_1[was] === b) {
          var best = -1;
          var near = 0.02;
          var inductionVariable_0 = 0;
          var last_0 = o.t15_1[was];
          if (inductionVariable_0 < last_0)
            do {
              var s = inductionVariable_0;
              inductionVariable_0 = inductionVariable_0 + 1 | 0;
              var u = imul(was, 4) + s | 0;
              var ex = o.h16_1[imul(u, 3)] - lx;
              var ey = o.h16_1[imul(u, 3) + 1 | 0] - ly;
              var ez = o.h16_1[imul(u, 3) + 2 | 0] - lz;
              var e = ex * ex + ey * ey + ez * ez;
              if (e < near) {
                near = e;
                best = u;
              }
            }
             while (inductionVariable_0 < last_0);
          if (best >= 0) {
            t.c16_1[p] = o.c16_1[best];
            var h = imul(was, 6);
            var fx = o.d16_1[best] * o.z15_1[h] + o.e16_1[best] * o.z15_1[h + 3 | 0];
            var fy = o.d16_1[best] * o.z15_1[h + 1 | 0] + o.e16_1[best] * o.z15_1[h + 4 | 0];
            var fz = o.d16_1[best] * o.z15_1[h + 2 | 0] + o.e16_1[best] * o.z15_1[h + 5 | 0];
            t.d16_1[p] = fx * ax + fy * ay + fz * az;
            t.e16_1[p] = fx * bx + fy * by + fz * bz;
          }
        }
        var e_0 = t.a16_1;
        t.g16_1[p] = $this.rf_1 * ($this.fe_1[b] - $this.fe_1[a]) + $this.sf_1 * ($this.ge_1[b] - $this.ge_1[a]) + $this.tf_1 * ($this.he_1[b] - $this.he_1[a]) + e_0[w + 3 | 0] * $this.ie_1[b] + e_0[w + 4 | 0] * $this.je_1[b] + e_0[w + 5 | 0] * $this.ke_1[b] - e_0[w] * $this.ie_1[a] - e_0[w + 1 | 0] * $this.je_1[a] - e_0[w + 2 | 0] * $this.ke_1[a];
      }
       while (inductionVariable < last);
  }
  function arm($this, r, o, a, b, rx, ry, rz, sx, sy, sz, ax, ay, az) {
    var p = ry * az - rz * ay;
    var q = rz * ax - rx * az;
    var s = rx * ay - ry * ax;
    r[o] = p;
    r[o + 1 | 0] = q;
    r[o + 2 | 0] = s;
    var u = sy * az - sz * ay;
    var v = sz * ax - sx * az;
    var w = sx * ay - sy * ax;
    r[o + 3 | 0] = u;
    r[o + 4 | 0] = v;
    r[o + 5 | 0] = w;
    var i = imul(a, 6);
    var j = imul(b, 6);
    var m = $this.xe_1;
    var a1 = m[i] * p + m[i + 1 | 0] * q + m[i + 2 | 0] * s;
    var a2 = m[i + 1 | 0] * p + m[i + 3 | 0] * q + m[i + 4 | 0] * s;
    var a3 = m[i + 2 | 0] * p + m[i + 4 | 0] * q + m[i + 5 | 0] * s;
    var b1 = m[j] * u + m[j + 1 | 0] * v + m[j + 2 | 0] * w;
    var b2 = m[j + 1 | 0] * u + m[j + 3 | 0] * v + m[j + 4 | 0] * w;
    var b3 = m[j + 2 | 0] * u + m[j + 4 | 0] * v + m[j + 5 | 0] * w;
    r[o + 6 | 0] = a1;
    r[o + 7 | 0] = a2;
    r[o + 8 | 0] = a3;
    r[o + 9 | 0] = b1;
    r[o + 10 | 0] = b2;
    r[o + 11 | 0] = b3;
    var k = $this.le_1[a] + $this.le_1[b] + a1 * p + a2 * q + a3 * s + b1 * u + b2 * v + b3 * w;
    r[o + 12 | 0] = k > 0 ? 1 / k : 0.0;
  }
  function reduce($this) {
    var p = $this.uf_1;
    var a = 0;
    var inductionVariable = 1;
    var last = $this.qf_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (p[imul(i, 4) + 3 | 0] < p[imul(a, 4) + 3 | 0] - 1.0E-9)
          a = i;
      }
       while (inductionVariable < last);
    var b = -1;
    var d = -1.0;
    var inductionVariable_0 = 0;
    var last_0 = $this.qf_1;
    if (inductionVariable_0 < last_0)
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var e = sq($this, p[imul(i_0, 4)] - p[imul(a, 4)]) + sq($this, p[imul(i_0, 4) + 1 | 0] - p[imul(a, 4) + 1 | 0]) + sq($this, p[imul(i_0, 4) + 2 | 0] - p[imul(a, 4) + 2 | 0]);
        if (!(i_0 === a) && e > d + 1.0E-9) {
          d = e;
          b = i_0;
        }
      }
       while (inductionVariable_0 < last_0);
    var c = -1;
    var s = -1;
    var most = 1.0E-9;
    var least = -1.0E-9;
    var ux = p[imul(b, 4)] - p[imul(a, 4)];
    var uy = p[imul(b, 4) + 1 | 0] - p[imul(a, 4) + 1 | 0];
    var uz = p[imul(b, 4) + 2 | 0] - p[imul(a, 4) + 2 | 0];
    var inductionVariable_1 = 0;
    var last_1 = $this.qf_1;
    if (inductionVariable_1 < last_1)
      $l$loop: do {
        var i_1 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        if (i_1 === a || i_1 === b)
          continue $l$loop;
        var wx = p[imul(i_1, 4)] - p[imul(a, 4)];
        var wy = p[imul(i_1, 4) + 1 | 0] - p[imul(a, 4) + 1 | 0];
        var wz = p[imul(i_1, 4) + 2 | 0] - p[imul(a, 4) + 2 | 0];
        var e_0 = (uy * wz - uz * wy) * $this.rf_1 + (uz * wx - ux * wz) * $this.sf_1 + (ux * wy - uy * wx) * $this.tf_1;
        if (e_0 > most + 1.0E-9) {
          most = e_0;
          c = i_1;
        }
        if (e_0 < least - 1.0E-9) {
          least = e_0;
          s = i_1;
        }
      }
       while (inductionVariable_1 < last_1);
    // Inline function 'kotlin.intArrayOf' call
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = new Int32Array([a, b, c, s]);
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var inductionVariable_2 = 0;
    var last_2 = tmp0.length;
    while (inductionVariable_2 < last_2) {
      var element = tmp0[inductionVariable_2];
      inductionVariable_2 = inductionVariable_2 + 1 | 0;
      if (element >= 0) {
        destination.e(element);
      }
    }
    var q = destination;
    var t = new Float64Array(16);
    var iterator = q.f();
    var index = 0;
    while (iterator.g()) {
      var k = index;
      index = index + 1 | 0;
      var i_2 = iterator.h();
      var inductionVariable_3 = 0;
      if (inductionVariable_3 <= 3)
        do {
          var h = inductionVariable_3;
          inductionVariable_3 = inductionVariable_3 + 1 | 0;
          t[imul(k, 4) + h | 0] = p[imul(i_2, 4) + h | 0];
        }
         while (inductionVariable_3 <= 3);
    }
    $this.qf_1 = q.i();
    var inductionVariable_4 = 0;
    var last_3 = imul($this.qf_1, 4);
    if (inductionVariable_4 < last_3)
      do {
        var i_3 = inductionVariable_4;
        inductionVariable_4 = inductionVariable_4 + 1 | 0;
        p[i_3] = t[i_3];
      }
       while (inductionVariable_4 < last_3);
  }
  function sq($this, a) {
    return a * a;
  }
  function point($this, px, py, pz, s) {
    var o = imul($this.qf_1, 4);
    if ((o + 4 | 0) > $this.uf_1.length)
      return Unit_instance;
    $this.uf_1[o] = px;
    $this.uf_1[o + 1 | 0] = py;
    $this.uf_1[o + 2 | 0] = pz;
    $this.uf_1[o + 3 | 0] = s;
    $this.qf_1 = $this.qf_1 + 1 | 0;
  }
  function meet($this, a, b) {
    var sa = $this.ud_1[a];
    var sb = $this.ud_1[b];
    if (sa === 2 && sb === 2) {
      var ex = $this.yd_1[b] - $this.yd_1[a];
      var ey = $this.zd_1[b] - $this.zd_1[a];
      var ez = $this.ae_1[b] - $this.ae_1[a];
      // Inline function 'kotlin.math.sqrt' call
      var x = ex * ex + ey * ey + ez * ez;
      var l = Math.sqrt(x);
      var s = l - $this.vd_1[a] - $this.vd_1[b];
      if (s > 0.03)
        return Unit_instance;
      if (l > 1.0E-9) {
        $this.rf_1 = ex / l;
        $this.sf_1 = ey / l;
        $this.tf_1 = ez / l;
      } else {
        $this.rf_1 = 0.0;
        $this.sf_1 = 1.0;
        $this.tf_1 = 0.0;
      }
      var k = $this.vd_1[a] + s / 2;
      point($this, $this.yd_1[a] + $this.rf_1 * k, $this.zd_1[a] + $this.sf_1 * k, $this.ae_1[a] + $this.tf_1 * k, s);
    } else if (sa === 2) {
      ball_0($this, a, b);
      $this.rf_1 = -$this.rf_1;
      $this.sf_1 = -$this.sf_1;
      $this.tf_1 = -$this.tf_1;
    } else if (sb === 2) {
      ball_0($this, b, a);
    } else {
      solids($this, a, b);
    }
  }
  function ball_0($this, s, b) {
    var o = imul(b, 9);
    var r = $this.we_1;
    var ex = $this.yd_1[s] - $this.yd_1[b];
    var ey = $this.zd_1[s] - $this.zd_1[b];
    var ez = $this.ae_1[s] - $this.ae_1[b];
    var lx = ex * r[o] + ey * r[o + 1 | 0] + ez * r[o + 2 | 0];
    var ly = ex * r[o + 3 | 0] + ey * r[o + 4 | 0] + ez * r[o + 5 | 0];
    var lz = ex * r[o + 6 | 0] + ey * r[o + 7 | 0] + ez * r[o + 8 | 0];
    var nx;
    var ny;
    var nz;
    var gap;
    var h = $this.wd_1[b];
    var R = $this.vd_1[s];
    if ($this.ud_1[b] === 0) {
      var cx = coerceIn_1(lx, -$this.vd_1[b], $this.vd_1[b]);
      var cy = coerceIn_1(ly, -h, h);
      var cz = coerceIn_1(lz, -$this.xd_1[b], $this.xd_1[b]);
      nx = lx - cx;
      ny = ly - cy;
      nz = lz - cz;
      var d = nx * nx + ny * ny + nz * nz;
      if (d > 1.0E-12) {
        // Inline function 'kotlin.math.sqrt' call
        var l = Math.sqrt(d);
        if (l - R > 0.03)
          return Unit_instance;
        nx = nx / l;
        ny = ny / l;
        nz = nz / l;
        gap = l;
      } else {
        var tmp = $this.vd_1[b];
        // Inline function 'kotlin.math.abs' call
        var a = tmp - Math.abs(lx);
        // Inline function 'kotlin.math.abs' call
        var c = h - Math.abs(ly);
        var tmp_0 = $this.xd_1[b];
        // Inline function 'kotlin.math.abs' call
        var e = tmp_0 - Math.abs(lz);
        nx = 0.0;
        ny = 0.0;
        nz = 0.0;
        if (a <= c && a <= e) {
          nx = lx < 0 ? -1.0 : 1.0;
          gap = -a;
        } else if (c <= e) {
          ny = ly < 0 ? -1.0 : 1.0;
          gap = -c;
        } else {
          nz = lz < 0 ? -1.0 : 1.0;
          gap = -e;
        }
      }
    } else {
      // Inline function 'kotlin.math.sqrt' call
      var x = lx * lx + lz * lz;
      var q = Math.sqrt(x);
      var k = q > $this.vd_1[b] ? $this.vd_1[b] / q : 1.0;
      var cx_0 = lx * k;
      var cz_0 = lz * k;
      var cy_0 = coerceIn_1(ly, -h, h);
      nx = lx - cx_0;
      ny = ly - cy_0;
      nz = lz - cz_0;
      var d_0 = nx * nx + ny * ny + nz * nz;
      if (d_0 > 1.0E-12) {
        // Inline function 'kotlin.math.sqrt' call
        var l_0 = Math.sqrt(d_0);
        if (l_0 - R > 0.03)
          return Unit_instance;
        nx = nx / l_0;
        ny = ny / l_0;
        nz = nz / l_0;
        gap = l_0;
      } else {
        var a_0 = $this.vd_1[b] - q;
        // Inline function 'kotlin.math.abs' call
        var c_0 = h - Math.abs(ly);
        if (a_0 <= c_0 && q > 1.0E-9) {
          nx = lx / q;
          ny = 0.0;
          nz = lz / q;
          gap = -a_0;
        } else {
          nx = 0.0;
          ny = ly < 0 ? -1.0 : 1.0;
          nz = 0.0;
          gap = -c_0;
        }
      }
    }
    $this.rf_1 = r[o] * nx + r[o + 3 | 0] * ny + r[o + 6 | 0] * nz;
    $this.sf_1 = r[o + 1 | 0] * nx + r[o + 4 | 0] * ny + r[o + 7 | 0] * nz;
    $this.tf_1 = r[o + 2 | 0] * nx + r[o + 5 | 0] * ny + r[o + 8 | 0] * nz;
    var m = gap - (gap - R) / 2;
    point($this, $this.yd_1[s] - $this.rf_1 * m, $this.zd_1[s] - $this.sf_1 * m, $this.ae_1[s] - $this.tf_1 * m, gap - R);
  }
  function width($this, i, ax, ay, az) {
    var o = imul(i, 9);
    var r = $this.we_1;
    var v = ax * r[o + 3 | 0] + ay * r[o + 4 | 0] + az * r[o + 5 | 0];
    var u = ax * r[o] + ay * r[o + 1 | 0] + az * r[o + 2 | 0];
    var w = ax * r[o + 6 | 0] + ay * r[o + 7 | 0] + az * r[o + 8 | 0];
    var tmp;
    if ($this.ud_1[i] === 0) {
      var tmp_0 = $this.vd_1[i];
      // Inline function 'kotlin.math.abs' call
      var tmp_1 = tmp_0 * Math.abs(u);
      var tmp_2 = $this.wd_1[i];
      // Inline function 'kotlin.math.abs' call
      var tmp_3 = tmp_1 + tmp_2 * Math.abs(v);
      var tmp_4 = $this.xd_1[i];
      // Inline function 'kotlin.math.abs' call
      tmp = tmp_3 + tmp_4 * Math.abs(w);
    } else {
      var tmp_5 = $this.wd_1[i];
      // Inline function 'kotlin.math.abs' call
      var tmp_6 = tmp_5 * Math.abs(v);
      var tmp_7 = $this.vd_1[i];
      // Inline function 'kotlin.math.sqrt' call
      var x = u * u + w * w;
      tmp = tmp_6 + tmp_7 * Math.sqrt(x);
    }
    return tmp;
  }
  function axis($this, a, b, px, py, pz, type, index, handicap) {
    var ax = px;
    var ay = py;
    var az = pz;
    var l = ax * ax + ay * ay + az * az;
    if (l < 1.0E-6)
      return true;
    // Inline function 'kotlin.math.sqrt' call
    var k = 1 / Math.sqrt(l);
    ax = ax * k;
    ay = ay * k;
    az = az * k;
    var d = ax * $this.bg_1 + ay * $this.cg_1 + az * $this.dg_1;
    if (d < 0) {
      ax = -ax;
      ay = -ay;
      az = -az;
      d = -d;
    }
    var s = d - width($this, a, ax, ay, az) - width($this, b, ax, ay, az);
    if (s > 0.03)
      return false;
    if (s - handicap > $this.vf_1) {
      $this.vf_1 = s;
      $this.wf_1 = type;
      $this.xf_1 = index;
      $this.yf_1 = ax;
      $this.zf_1 = ay;
      $this.ag_1 = az;
    }
    return true;
  }
  function solids($this, a, b) {
    $this.bg_1 = $this.yd_1[b] - $this.yd_1[a];
    $this.cg_1 = $this.zd_1[b] - $this.zd_1[a];
    $this.dg_1 = $this.ae_1[b] - $this.ae_1[a];
    $this.vf_1 = -1.0E9;
    var r = $this.we_1;
    var p = imul(a, 9);
    var q = imul(b, 9);
    var ba = $this.ud_1[a] === 0;
    var bb = $this.ud_1[b] === 0;
    var inductionVariable = 0;
    if (inductionVariable <= 2)
      do {
        var k = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (ba || k === 1)
          if (!axis($this, a, b, r[p + imul(k, 3) | 0], r[(p + imul(k, 3) | 0) + 1 | 0], r[(p + imul(k, 3) | 0) + 2 | 0], 0, k, 0.0))
            return Unit_instance;
      }
       while (inductionVariable <= 2);
    var inductionVariable_0 = 0;
    if (inductionVariable_0 <= 2)
      do {
        var k_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        if (bb || k_0 === 1)
          if (!axis($this, a, b, r[q + imul(k_0, 3) | 0], r[(q + imul(k_0, 3) | 0) + 1 | 0], r[(q + imul(k_0, 3) | 0) + 2 | 0], 1, k_0, 0.004))
            return Unit_instance;
      }
       while (inductionVariable_0 <= 2);
    var inductionVariable_1 = 0;
    if (inductionVariable_1 <= 2)
      do {
        var k_1 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        if (ba || k_1 === 1) {
          var inductionVariable_2 = 0;
          if (inductionVariable_2 <= 2)
            do {
              var h = inductionVariable_2;
              inductionVariable_2 = inductionVariable_2 + 1 | 0;
              if (bb || h === 1) {
                var ax = r[p + imul(k_1, 3) | 0];
                var ay = r[(p + imul(k_1, 3) | 0) + 1 | 0];
                var az = r[(p + imul(k_1, 3) | 0) + 2 | 0];
                var bx = r[q + imul(h, 3) | 0];
                var by = r[(q + imul(h, 3) | 0) + 1 | 0];
                var bz = r[(q + imul(h, 3) | 0) + 2 | 0];
                if (!axis($this, a, b, ay * bz - az * by, az * bx - ax * bz, ax * by - ay * bx, 2, imul(k_1, 3) + h | 0, 0.012))
                  return Unit_instance;
              }
            }
             while (inductionVariable_2 <= 2);
        }
      }
       while (inductionVariable_1 <= 2);
    if (!ba && !radial($this, a, b, a, b))
      return Unit_instance;
    if (!bb && !radial($this, a, b, b, a))
      return Unit_instance;
    $this.rf_1 = $this.yf_1;
    $this.sf_1 = $this.zf_1;
    $this.tf_1 = $this.ag_1;
    if ($this.wf_1 >= 2) {
      var fa = ba ? flat($this, a, $this.yf_1, $this.zf_1, $this.ag_1) : -1;
      var fb = bb ? flat($this, b, $this.yf_1, $this.zf_1, $this.ag_1) : -1;
      if (fa >= 0) {
        face($this, a, fa, 1.0, true);
        clip($this, b, -1.0, a, 1.0);
      } else if (fb >= 0) {
        face($this, b, fb, -1.0, true);
        clip($this, a, 1.0, b, -1.0);
      } else {
        line($this, a, 1.0, $this.wf_1 === 2 ? $this.xf_1 / 3 | 0 : -1, $this.jg_1);
        line($this, b, -1.0, $this.wf_1 === 2 ? $this.xf_1 % 3 | 0 : -1, $this.kg_1);
        cross($this);
      }
    } else if ($this.wf_1 === 0) {
      face($this, a, $this.xf_1, 1.0, true);
      clip($this, b, -1.0, a, 1.0);
    } else {
      face($this, b, $this.xf_1, -1.0, true);
      clip($this, a, 1.0, b, -1.0);
    }
  }
  function radial($this, a, b, c, d) {
    var r = $this.we_1;
    var o = imul(c, 9);
    var ex = $this.yd_1[d] - $this.yd_1[c];
    var ey = $this.zd_1[d] - $this.zd_1[c];
    var ez = $this.ae_1[d] - $this.ae_1[c];
    if ($this.ud_1[d] === 0) {
      var q = imul(d, 9);
      var lx = coerceIn_1(-(ex * r[q] + ey * r[q + 1 | 0] + ez * r[q + 2 | 0]), -$this.vd_1[d], $this.vd_1[d]);
      var ly = coerceIn_1(-(ex * r[q + 3 | 0] + ey * r[q + 4 | 0] + ez * r[q + 5 | 0]), -$this.wd_1[d], $this.wd_1[d]);
      var lz = coerceIn_1(-(ex * r[q + 6 | 0] + ey * r[q + 7 | 0] + ez * r[q + 8 | 0]), -$this.xd_1[d], $this.xd_1[d]);
      ex = ex + (r[q] * lx + r[q + 3 | 0] * ly + r[q + 6 | 0] * lz);
      ey = ey + (r[q + 1 | 0] * lx + r[q + 4 | 0] * ly + r[q + 7 | 0] * lz);
      ez = ez + (r[q + 2 | 0] * lx + r[q + 5 | 0] * ly + r[q + 8 | 0] * lz);
    }
    var t = ex * r[o + 3 | 0] + ey * r[o + 4 | 0] + ez * r[o + 5 | 0];
    return axis($this, a, b, ex - r[o + 3 | 0] * t, ey - r[o + 4 | 0] * t, ez - r[o + 5 | 0] * t, 3, 0, 0.012);
  }
  function flat($this, i, ax, ay, az) {
    var o = imul(i, 9);
    var inductionVariable = 0;
    if (inductionVariable <= 2)
      do {
        var k = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        // Inline function 'kotlin.math.abs' call
        var x = $this.we_1[o + imul(k, 3) | 0] * ax + $this.we_1[(o + imul(k, 3) | 0) + 1 | 0] * ay + $this.we_1[(o + imul(k, 3) | 0) + 2 | 0] * az;
        if (Math.abs(x) > 0.985)
          return k;
      }
       while (inductionVariable <= 2);
    return -1;
  }
  function face($this, i, k0, sign, asRef) {
    var o = imul(i, 9);
    var r = $this.we_1;
    var ax = $this.yf_1 * sign;
    var ay = $this.zf_1 * sign;
    var az = $this.ag_1 * sign;
    var out = asRef ? $this.eg_1 : $this.gg_1;
    var c = {_v: 0};
    if ($this.ud_1[i] === 0) {
      var k = k0;
      if (k < 0) {
        var m = -1.0;
        var inductionVariable = 0;
        if (inductionVariable <= 2)
          do {
            var q = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            // Inline function 'kotlin.math.abs' call
            var x = r[o + imul(q, 3) | 0] * ax + r[(o + imul(q, 3) | 0) + 1 | 0] * ay + r[(o + imul(q, 3) | 0) + 2 | 0] * az;
            var d = Math.abs(x);
            if (d > m + 1.0E-9) {
              m = d;
              k = q;
            }
          }
           while (inductionVariable <= 2);
      }
      // Inline function 'kotlin.doubleArrayOf' call
      var e = new Float64Array([$this.vd_1[i], $this.wd_1[i], $this.xd_1[i]]);
      var u = (k + 1 | 0) % 3 | 0;
      var v = (k + 2 | 0) % 3 | 0;
      var s = r[o + imul(k, 3) | 0] * ax + r[(o + imul(k, 3) | 0) + 1 | 0] * ay + r[(o + imul(k, 3) | 0) + 2 | 0] * az < 0 ? -1.0 : 1.0;
      var inductionVariable_0 = 0;
      if (inductionVariable_0 <= 3)
        do {
          var q_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          var a = (q_0 === 0 || q_0 === 3 ? -e[u] : e[u]) * s;
          var b = q_0 < 2 ? -e[v] : e[v];
          face$put(out, c, $this.yd_1[i] + r[o + imul(k, 3) | 0] * e[k] * s + r[o + imul(u, 3) | 0] * a + r[o + imul(v, 3) | 0] * b, $this.zd_1[i] + r[(o + imul(k, 3) | 0) + 1 | 0] * e[k] * s + r[(o + imul(u, 3) | 0) + 1 | 0] * a + r[(o + imul(v, 3) | 0) + 1 | 0] * b, $this.ae_1[i] + r[(o + imul(k, 3) | 0) + 2 | 0] * e[k] * s + r[(o + imul(u, 3) | 0) + 2 | 0] * a + r[(o + imul(v, 3) | 0) + 2 | 0] * b);
        }
         while (inductionVariable_0 <= 3);
    } else {
      var d_0 = r[o + 3 | 0] * ax + r[o + 4 | 0] * ay + r[o + 5 | 0] * az;
      var u_0 = ax * r[o] + ay * r[o + 1 | 0] + az * r[o + 2 | 0];
      var w = ax * r[o + 6 | 0] + ay * r[o + 7 | 0] + az * r[o + 8 | 0];
      // Inline function 'kotlin.math.sqrt' call
      var x_0 = u_0 * u_0 + w * w;
      var l = Math.sqrt(x_0);
      if (l > 0.04) {
        u_0 = u_0 / l;
        w = w / l;
      } else {
        u_0 = 1.0;
        w = 0.0;
      }
      var tmp;
      if (!asRef) {
        // Inline function 'kotlin.math.abs' call
        tmp = Math.abs(d_0) < 0.35;
      } else {
        tmp = false;
      }
      if (tmp) {
        var px = (r[o] * u_0 + r[o + 6 | 0] * w) * $this.vd_1[i];
        var py = (r[o + 1 | 0] * u_0 + r[o + 7 | 0] * w) * $this.vd_1[i];
        var pz = (r[o + 2 | 0] * u_0 + r[o + 8 | 0] * w) * $this.vd_1[i];
        var inductionVariable_1 = 0;
        if (inductionVariable_1 <= 1)
          do {
            var s_0 = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            var h = s_0 === 0 ? -$this.wd_1[i] : $this.wd_1[i];
            face$put(out, c, $this.yd_1[i] + px + r[o + 3 | 0] * h, $this.zd_1[i] + py + r[o + 4 | 0] * h, $this.ae_1[i] + pz + r[o + 5 | 0] * h);
          }
           while (inductionVariable_1 <= 1);
      } else {
        var h_0 = d_0 < 0 ? -$this.wd_1[i] : $this.wd_1[i];
        var turn = d_0 < 0 ? 1.0 : -1.0;
        var inductionVariable_2 = 0;
        if (inductionVariable_2 <= 7)
          do {
            var q_1 = inductionVariable_2;
            inductionVariable_2 = inductionVariable_2 + 1 | 0;
            var cu = Companion_getInstance_20().m16_1[q_1] * $this.vd_1[i];
            var su = Companion_getInstance_20().m16_1[(q_1 + 6 | 0) % 8 | 0] * $this.vd_1[i] * turn;
            var a_0 = u_0 * cu - w * su;
            var b_0 = w * cu + u_0 * su;
            face$put(out, c, $this.yd_1[i] + r[o] * a_0 + r[o + 6 | 0] * b_0 + r[o + 3 | 0] * h_0, $this.zd_1[i] + r[o + 1 | 0] * a_0 + r[o + 7 | 0] * b_0 + r[o + 4 | 0] * h_0, $this.ae_1[i] + r[o + 2 | 0] * a_0 + r[o + 8 | 0] * b_0 + r[o + 5 | 0] * h_0);
          }
           while (inductionVariable_2 <= 7);
      }
    }
    if (asRef)
      $this.fg_1 = c._v;
    else
      $this.hg_1 = c._v;
  }
  function clip($this, i, sign, owner, out) {
    face($this, i, -1, sign, false);
    var nx = $this.yf_1 * out;
    var ny = $this.zf_1 * out;
    var nz = $this.ag_1 * out;
    var inductionVariable = 0;
    var last = $this.fg_1;
    if (inductionVariable < last)
      $l$loop: do {
        var e = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a = imul(e, 3);
        var b = imul((e + 1 | 0) % $this.fg_1 | 0, 3);
        var gx = $this.eg_1[b] - $this.eg_1[a];
        var gy = $this.eg_1[b + 1 | 0] - $this.eg_1[a + 1 | 0];
        var gz = $this.eg_1[b + 2 | 0] - $this.eg_1[a + 2 | 0];
        var px = gy * nz - gz * ny;
        var py = gz * nx - gx * nz;
        var pz = gx * ny - gy * nx;
        // Inline function 'kotlin.math.sqrt' call
        var x = px * px + py * py + pz * pz;
        var l = Math.sqrt(x);
        if (l < 1.0E-9)
          continue $l$loop;
        var o = $this.eg_1[a] * px + $this.eg_1[a + 1 | 0] * py + $this.eg_1[a + 2 | 0] * pz + 1.0E-7;
        var c = 0;
        var m = $this.hg_1;
        if (m === 0)
          return Unit_instance;
        var inductionVariable_0 = 0;
        var last_0 = m === 2 ? 1 : m;
        if (inductionVariable_0 < last_0)
          do {
            var q = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var s = imul(q, 3);
            var t = imul((q + 1 | 0) % m | 0, 3);
            var ds = $this.gg_1[s] * px + $this.gg_1[s + 1 | 0] * py + $this.gg_1[s + 2 | 0] * pz - o;
            var dt = $this.gg_1[t] * px + $this.gg_1[t + 1 | 0] * py + $this.gg_1[t + 2 | 0] * pz - o;
            if (ds <= 0) {
              $this.ig_1[imul(c, 3)] = $this.gg_1[s];
              $this.ig_1[imul(c, 3) + 1 | 0] = $this.gg_1[s + 1 | 0];
              $this.ig_1[imul(c, 3) + 2 | 0] = $this.gg_1[s + 2 | 0];
              c = c + 1 | 0;
            }
            if (!(ds > 0 === dt > 0)) {
              var k = ds / (ds - dt);
              $this.ig_1[imul(c, 3)] = $this.gg_1[s] + ($this.gg_1[t] - $this.gg_1[s]) * k;
              $this.ig_1[imul(c, 3) + 1 | 0] = $this.gg_1[s + 1 | 0] + ($this.gg_1[t + 1 | 0] - $this.gg_1[s + 1 | 0]) * k;
              $this.ig_1[imul(c, 3) + 2 | 0] = $this.gg_1[s + 2 | 0] + ($this.gg_1[t + 2 | 0] - $this.gg_1[s + 2 | 0]) * k;
              c = c + 1 | 0;
            }
            if (m === 2 && dt <= 0) {
              $this.ig_1[imul(c, 3)] = $this.gg_1[t];
              $this.ig_1[imul(c, 3) + 1 | 0] = $this.gg_1[t + 1 | 0];
              $this.ig_1[imul(c, 3) + 2 | 0] = $this.gg_1[t + 2 | 0];
              c = c + 1 | 0;
            }
          }
           while (inductionVariable_0 < last_0);
        $this.hg_1 = c;
        var inductionVariable_1 = 0;
        var last_1 = imul(c, 3);
        if (inductionVariable_1 < last_1)
          do {
            var q_0 = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            $this.gg_1[q_0] = $this.ig_1[q_0];
          }
           while (inductionVariable_1 < last_1);
      }
       while (inductionVariable < last);
    var f = $this.eg_1[0] * nx + $this.eg_1[1] * ny + $this.eg_1[2] * nz;
    var inductionVariable_2 = 0;
    var last_2 = $this.hg_1;
    if (inductionVariable_2 < last_2)
      do {
        var q_1 = inductionVariable_2;
        inductionVariable_2 = inductionVariable_2 + 1 | 0;
        var s_0 = $this.gg_1[imul(q_1, 3)] * nx + $this.gg_1[imul(q_1, 3) + 1 | 0] * ny + $this.gg_1[imul(q_1, 3) + 2 | 0] * nz - f;
        if (s_0 <= 0.03) {
          point($this, $this.gg_1[imul(q_1, 3)] - nx * s_0 / 2, $this.gg_1[imul(q_1, 3) + 1 | 0] - ny * s_0 / 2, $this.gg_1[imul(q_1, 3) + 2 | 0] - nz * s_0 / 2, s_0);
        }
      }
       while (inductionVariable_2 < last_2);
  }
  function line($this, i, sign, k0, out) {
    var o = imul(i, 9);
    var r = $this.we_1;
    var ax = $this.yf_1 * sign;
    var ay = $this.zf_1 * sign;
    var az = $this.ag_1 * sign;
    if ($this.ud_1[i] === 0) {
      var k = k0;
      if (k < 0) {
        var m = 9.0;
        var inductionVariable = 0;
        if (inductionVariable <= 2)
          do {
            var q = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            // Inline function 'kotlin.math.abs' call
            var x = r[o + imul(q, 3) | 0] * ax + r[(o + imul(q, 3) | 0) + 1 | 0] * ay + r[(o + imul(q, 3) | 0) + 2 | 0] * az;
            var d = Math.abs(x);
            if (d < m - 1.0E-9) {
              m = d;
              k = q;
            }
          }
           while (inductionVariable <= 2);
      }
      var px = $this.yd_1[i];
      var py = $this.zd_1[i];
      var pz = $this.ae_1[i];
      var inductionVariable_0 = 0;
      if (inductionVariable_0 <= 2)
        do {
          var q_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if (!(q_0 === k)) {
            var e;
            switch (q_0) {
              case 0:
                e = $this.vd_1[i];
                break;
              case 1:
                e = $this.wd_1[i];
                break;
              default:
                e = $this.xd_1[i];
                break;
            }
            var s = r[o + imul(q_0, 3) | 0] * ax + r[(o + imul(q_0, 3) | 0) + 1 | 0] * ay + r[(o + imul(q_0, 3) | 0) + 2 | 0] * az < 0 ? -e : e;
            px = px + r[o + imul(q_0, 3) | 0] * s;
            py = py + r[(o + imul(q_0, 3) | 0) + 1 | 0] * s;
            pz = pz + r[(o + imul(q_0, 3) | 0) + 2 | 0] * s;
          }
        }
         while (inductionVariable_0 <= 2);
      var e_0;
      switch (k) {
        case 0:
          e_0 = $this.vd_1[i];
          break;
        case 1:
          e_0 = $this.wd_1[i];
          break;
        default:
          e_0 = $this.xd_1[i];
          break;
      }
      var inductionVariable_1 = 0;
      if (inductionVariable_1 <= 1)
        do {
          var q_1 = inductionVariable_1;
          inductionVariable_1 = inductionVariable_1 + 1 | 0;
          var s_0 = q_1 === 0 ? -e_0 : e_0;
          out[imul(q_1, 3)] = px + r[o + imul(k, 3) | 0] * s_0;
          out[imul(q_1, 3) + 1 | 0] = py + r[(o + imul(k, 3) | 0) + 1 | 0] * s_0;
          out[imul(q_1, 3) + 2 | 0] = pz + r[(o + imul(k, 3) | 0) + 2 | 0] * s_0;
        }
         while (inductionVariable_1 <= 1);
    } else {
      var d_0 = r[o + 3 | 0] * ax + r[o + 4 | 0] * ay + r[o + 5 | 0] * az;
      var px_0 = ax - r[o + 3 | 0] * d_0;
      var py_0 = ay - r[o + 4 | 0] * d_0;
      var pz_0 = az - r[o + 5 | 0] * d_0;
      // Inline function 'kotlin.math.sqrt' call
      var x_0 = px_0 * px_0 + py_0 * py_0 + pz_0 * pz_0;
      var l = Math.sqrt(x_0);
      var q_2 = l > 1.0E-9 ? $this.vd_1[i] / l : 0.0;
      px_0 = px_0 * q_2;
      py_0 = py_0 * q_2;
      pz_0 = pz_0 * q_2;
      var inductionVariable_2 = 0;
      if (inductionVariable_2 <= 1)
        do {
          var s_1 = inductionVariable_2;
          inductionVariable_2 = inductionVariable_2 + 1 | 0;
          var h = s_1 === 0 ? -$this.wd_1[i] : $this.wd_1[i];
          out[imul(s_1, 3)] = $this.yd_1[i] + px_0 + r[o + 3 | 0] * h;
          out[imul(s_1, 3) + 1 | 0] = $this.zd_1[i] + py_0 + r[o + 4 | 0] * h;
          out[imul(s_1, 3) + 2 | 0] = $this.ae_1[i] + pz_0 + r[o + 5 | 0] * h;
        }
         while (inductionVariable_2 <= 1);
    }
  }
  function cross($this) {
    var p = $this.jg_1;
    var q = $this.kg_1;
    var ax = p[3] - p[0];
    var ay = p[4] - p[1];
    var az = p[5] - p[2];
    var bx = q[3] - q[0];
    var by = q[4] - q[1];
    var bz = q[5] - q[2];
    var cx = p[0] - q[0];
    var cy = p[1] - q[1];
    var cz = p[2] - q[2];
    var a = ax * ax + ay * ay + az * az;
    var e = bx * bx + by * by + bz * bz;
    var f = bx * cx + by * cy + bz * cz;
    var c = ax * cx + ay * cy + az * cz;
    var b = ax * bx + ay * by + az * bz;
    if (a < 1.0E-9 || e < 1.0E-9)
      return Unit_instance;
    var d = a * e - b * b;
    if (d < 0.001 * a * e) {
      var inductionVariable = 0;
      if (inductionVariable <= 1)
        do {
          var k = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var t = k;
          var s = coerceIn_1((b * t - c) / a, 0.0, 1.0);
          cross$put(p, ax, ay, az, q, bx, by, bz, $this, s, coerceIn_1((b * s + f) / e, 0.0, 1.0));
        }
         while (inductionVariable <= 1);
    } else {
      var s_0 = coerceIn_1((b * f - c * e) / d, 0.0, 1.0);
      var t_0 = (b * s_0 + f) / e;
      if (t_0 < 0) {
        t_0 = 0.0;
        s_0 = coerceIn_1(-c / a, 0.0, 1.0);
      } else if (t_0 > 1) {
        t_0 = 1.0;
        s_0 = coerceIn_1((b - c) / a, 0.0, 1.0);
      }
      cross$put(p, ax, ay, az, q, bx, by, bz, $this, s_0, t_0);
    }
  }
  function part_1($this, dt, steps) {
    var inductionVariable = 0;
    var last = $this.sd_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if ($this.td_1[i]) {
          axes($this, i);
          inertia($this, i);
        }
      }
       while (inductionVariable < last);
    var t = $this.nf_1;
    $this.nf_1 = $this.of_1;
    $this.of_1 = t;
    var inductionVariable_0 = 0;
    var last_0 = $this.of_1.q15_1;
    if (inductionVariable_0 < last_0)
      do {
        var c = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        $this.pf_1[imul($this.of_1.r15_1[c], $this.rd_1) + $this.of_1.s15_1[c] | 0] = c;
      }
       while (inductionVariable_0 < last_0);
    var k = 0;
    $l$loop: while (true) {
      var tmp;
      if (collide($this, false)) {
        var _unary__edvuaz = k;
        k = _unary__edvuaz + 1 | 0;
        tmp = _unary__edvuaz < 6;
      } else {
        tmp = false;
      }
      if (!tmp) {
        break $l$loop;
      }
    }
    var inductionVariable_1 = 0;
    var last_1 = $this.of_1.q15_1;
    if (inductionVariable_1 < last_1)
      do {
        var c_0 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        $this.pf_1[imul($this.of_1.r15_1[c_0], $this.rd_1) + $this.of_1.s15_1[c_0] | 0] = -1;
      }
       while (inductionVariable_1 < last_1);
    var h = dt / steps;
    var inductionVariable_2 = 0;
    var last_2 = $this.sd_1;
    if (inductionVariable_2 < last_2)
      do {
        var i_0 = inductionVariable_2;
        inductionVariable_2 = inductionVariable_2 + 1 | 0;
        $this.ye_1[i_0] = 0.0;
        $this.ze_1[i_0] = 0.0;
        $this.af_1[i_0] = 0.0;
        $this.bf_1[i_0] = 0.0;
        $this.cf_1[i_0] = 0.0;
        $this.df_1[i_0] = 0.0;
      }
       while (inductionVariable_2 < last_2);
    // Inline function 'kotlin.repeat' call
    var inductionVariable_3 = 0;
    if (inductionVariable_3 < steps)
      do {
        var index = inductionVariable_3;
        inductionVariable_3 = inductionVariable_3 + 1 | 0;
        var inductionVariable_4 = 0;
        var last_3 = $this.sd_1;
        if (inductionVariable_4 < last_3)
          do {
            var i_1 = inductionVariable_4;
            inductionVariable_4 = inductionVariable_4 + 1 | 0;
            if ($this.td_1[i_1] && $this.le_1[i_1] > 0 && !$this.qe_1[i_1]) {
              var _array__4zh2yp = $this.ge_1;
              _array__4zh2yp[i_1] = _array__4zh2yp[i_1] - $this.mf_1 * h;
              var d = 1 / (1 + $this.pe_1[i_1] * h);
              var e = 1 / (1 + (0.25 + $this.pe_1[i_1]) * h);
              var _array__4zh2yp_0 = $this.fe_1;
              _array__4zh2yp_0[i_1] = _array__4zh2yp_0[i_1] * d;
              var _array__4zh2yp_1 = $this.ge_1;
              _array__4zh2yp_1[i_1] = _array__4zh2yp_1[i_1] * d;
              var _array__4zh2yp_2 = $this.he_1;
              _array__4zh2yp_2[i_1] = _array__4zh2yp_2[i_1] * d;
              var _array__4zh2yp_3 = $this.ie_1;
              _array__4zh2yp_3[i_1] = _array__4zh2yp_3[i_1] * e;
              var _array__4zh2yp_4 = $this.je_1;
              _array__4zh2yp_4[i_1] = _array__4zh2yp_4[i_1] * e;
              var _array__4zh2yp_5 = $this.ke_1;
              _array__4zh2yp_5[i_1] = _array__4zh2yp_5[i_1] * e;
            }
          }
           while (inductionVariable_4 < last_3);
        warm($this);
        solve($this, h, true);
        move($this, h);
        solve($this, h, false);
      }
       while (inductionVariable_3 < steps);
    spring($this);
    tell($this);
    sleep($this, dt);
  }
  function warm($this) {
    var t = $this.nf_1;
    var inductionVariable = 0;
    var last = t.q15_1;
    if (inductionVariable < last)
      do {
        var c = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a = t.r15_1[c];
        var b = t.s15_1[c];
        var g = imul(c, 6);
        var inductionVariable_0 = 0;
        var last_0 = t.t15_1[c];
        if (inductionVariable_0 < last_0)
          do {
            var q = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var p = imul(c, 4) + q | 0;
            var o = imul(p, 39);
            var jn = t.c16_1[p];
            var j1 = t.d16_1[p];
            var j2 = t.e16_1[p];
            push($this, t.a16_1, o, a, b, t.u15_1[c], t.v15_1[c], t.w15_1[c], jn);
            push($this, t.a16_1, o + 13 | 0, a, b, t.z15_1[g], t.z15_1[g + 1 | 0], t.z15_1[g + 2 | 0], j1);
            push($this, t.a16_1, o + 26 | 0, a, b, t.z15_1[g + 3 | 0], t.z15_1[g + 4 | 0], t.z15_1[g + 5 | 0], j2);
          }
           while (inductionVariable_0 < last_0);
      }
       while (inductionVariable < last);
  }
  function push($this, r, o, a, b, ax, ay, az, j) {
    var p = j * $this.le_1[a];
    var _array__4zh2yp = $this.fe_1;
    _array__4zh2yp[a] = _array__4zh2yp[a] - ax * p;
    var _array__4zh2yp_0 = $this.ge_1;
    _array__4zh2yp_0[a] = _array__4zh2yp_0[a] - ay * p;
    var _array__4zh2yp_1 = $this.he_1;
    _array__4zh2yp_1[a] = _array__4zh2yp_1[a] - az * p;
    var _array__4zh2yp_2 = $this.ie_1;
    _array__4zh2yp_2[a] = _array__4zh2yp_2[a] - r[o + 6 | 0] * j;
    var _array__4zh2yp_3 = $this.je_1;
    _array__4zh2yp_3[a] = _array__4zh2yp_3[a] - r[o + 7 | 0] * j;
    var _array__4zh2yp_4 = $this.ke_1;
    _array__4zh2yp_4[a] = _array__4zh2yp_4[a] - r[o + 8 | 0] * j;
    var q = j * $this.le_1[b];
    var _array__4zh2yp_5 = $this.fe_1;
    _array__4zh2yp_5[b] = _array__4zh2yp_5[b] + ax * q;
    var _array__4zh2yp_6 = $this.ge_1;
    _array__4zh2yp_6[b] = _array__4zh2yp_6[b] + ay * q;
    var _array__4zh2yp_7 = $this.he_1;
    _array__4zh2yp_7[b] = _array__4zh2yp_7[b] + az * q;
    var _array__4zh2yp_8 = $this.ie_1;
    _array__4zh2yp_8[b] = _array__4zh2yp_8[b] + r[o + 9 | 0] * j;
    var _array__4zh2yp_9 = $this.je_1;
    _array__4zh2yp_9[b] = _array__4zh2yp_9[b] + r[o + 10 | 0] * j;
    var _array__4zh2yp_10 = $this.ke_1;
    _array__4zh2yp_10[b] = _array__4zh2yp_10[b] + r[o + 11 | 0] * j;
  }
  function along($this, r, o, a, b, ax, ay, az) {
    return ax * ($this.fe_1[b] - $this.fe_1[a]) + ay * ($this.ge_1[b] - $this.ge_1[a]) + az * ($this.he_1[b] - $this.he_1[a]) + r[o + 3 | 0] * $this.ie_1[b] + r[o + 4 | 0] * $this.je_1[b] + r[o + 5 | 0] * $this.ke_1[b] - r[o] * $this.ie_1[a] - r[o + 1 | 0] * $this.je_1[a] - r[o + 2 | 0] * $this.ke_1[a];
  }
  function solve($this, h, soft) {
    var t = $this.nf_1;
    var r = t.a16_1;
    var inductionVariable = 0;
    var last = t.q15_1;
    if (inductionVariable < last)
      do {
        var c = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a = t.r15_1[c];
        var b = t.s15_1[c];
        var g = imul(c, 6);
        var nx = t.u15_1[c];
        var ny = t.v15_1[c];
        var nz = t.w15_1[c];
        var m = t.x15_1[c];
        var hz = $this.le_1[a] === 0.0 || $this.le_1[b] === 0.0 ? 60.0 : 30.0;
        var w = 6.283185307179586 * hz;
        var a1 = 20 + h * w;
        var a2 = h * w * a1;
        var a3 = 1 / (1 + a2);
        var rate = w / a1;
        var mass = a2 * a3;
        var inductionVariable_0 = 0;
        var last_0 = t.t15_1[c];
        if (inductionVariable_0 < last_0)
          do {
            var q = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var p = imul(c, 4) + q | 0;
            var o = imul(p, 39);
            var u = along($this, r, o + 13 | 0, a, b, t.z15_1[g], t.z15_1[g + 1 | 0], t.z15_1[g + 2 | 0]);
            var v = along($this, r, o + 26 | 0, a, b, t.z15_1[g + 3 | 0], t.z15_1[g + 4 | 0], t.z15_1[g + 5 | 0]);
            var n1 = t.d16_1[p] - u * r[o + 25 | 0];
            var n2 = t.e16_1[p] - v * r[o + 38 | 0];
            var most = m * t.c16_1[p];
            var l = n1 * n1 + n2 * n2;
            if (l > most * most) {
              // Inline function 'kotlin.math.sqrt' call
              var k = most / Math.sqrt(l);
              n1 = n1 * k;
              n2 = n2 * k;
            }
            push($this, r, o + 13 | 0, a, b, t.z15_1[g], t.z15_1[g + 1 | 0], t.z15_1[g + 2 | 0], n1 - t.d16_1[p]);
            push($this, r, o + 26 | 0, a, b, t.z15_1[g + 3 | 0], t.z15_1[g + 4 | 0], t.z15_1[g + 5 | 0], n2 - t.e16_1[p]);
            t.d16_1[p] = n1;
            t.e16_1[p] = n2;
          }
           while (inductionVariable_0 < last_0);
        var inductionVariable_1 = 0;
        var last_1 = t.t15_1[c];
        if (inductionVariable_1 < last_1)
          do {
            var q_0 = inductionVariable_1;
            inductionVariable_1 = inductionVariable_1 + 1 | 0;
            var p_0 = imul(c, 4) + q_0 | 0;
            var o_0 = imul(p_0, 39);
            var s = t.b16_1[p_0] + nx * ($this.ye_1[b] - $this.ye_1[a]) + ny * ($this.ze_1[b] - $this.ze_1[a]) + nz * ($this.af_1[b] - $this.af_1[a]) + r[o_0 + 3 | 0] * $this.bf_1[b] + r[o_0 + 4 | 0] * $this.cf_1[b] + r[o_0 + 5 | 0] * $this.df_1[b] - r[o_0] * $this.bf_1[a] - r[o_0 + 1 | 0] * $this.cf_1[a] - r[o_0 + 2 | 0] * $this.df_1[a];
            var bias = 0.0;
            var ms = 1.0;
            var js = 0.0;
            if (s > 0)
              bias = s / h;
            else if (soft) {
              var tmp0 = rate * coerceAtMost_0(s + 0.004, 0.0);
              // Inline function 'kotlin.math.max' call
              var b_0 = -4.0;
              bias = Math.max(tmp0, b_0);
              ms = mass;
              js = a3;
            }
            var vn = along($this, r, o_0, a, b, nx, ny, nz);
            // Inline function 'kotlin.math.max' call
            var b_1 = t.c16_1[p_0] - r[o_0 + 12 | 0] * ms * (vn + bias) - js * t.c16_1[p_0];
            var j = Math.max(0.0, b_1);
            push($this, r, o_0, a, b, nx, ny, nz, j - t.c16_1[p_0]);
            t.c16_1[p_0] = j;
            if (j > t.f16_1[p_0]) {
              t.f16_1[p_0] = j;
            }
          }
           while (inductionVariable_1 < last_1);
      }
       while (inductionVariable < last);
  }
  function move($this, h) {
    var inductionVariable = 0;
    var last = $this.sd_1;
    if (inductionVariable < last)
      $l$loop: do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if ($this.td_1[i] && !$this.qe_1[i]) {
          var a = $this.fe_1[i] * h;
          var b = $this.ge_1[i] * h;
          var c = $this.he_1[i] * h;
          var _array__4zh2yp = $this.yd_1;
          _array__4zh2yp[i] = _array__4zh2yp[i] + a;
          var _array__4zh2yp_0 = $this.zd_1;
          _array__4zh2yp_0[i] = _array__4zh2yp_0[i] + b;
          var _array__4zh2yp_1 = $this.ae_1;
          _array__4zh2yp_1[i] = _array__4zh2yp_1[i] + c;
          var _array__4zh2yp_2 = $this.ye_1;
          _array__4zh2yp_2[i] = _array__4zh2yp_2[i] + a;
          var _array__4zh2yp_3 = $this.ze_1;
          _array__4zh2yp_3[i] = _array__4zh2yp_3[i] + b;
          var _array__4zh2yp_4 = $this.af_1;
          _array__4zh2yp_4[i] = _array__4zh2yp_4[i] + c;
          var p = $this.ie_1[i] * h;
          var q = $this.je_1[i] * h;
          var s = $this.ke_1[i] * h;
          if (p === 0.0 && q === 0.0 && s === 0.0)
            continue $l$loop;
          var _array__4zh2yp_5 = $this.bf_1;
          _array__4zh2yp_5[i] = _array__4zh2yp_5[i] + p;
          var _array__4zh2yp_6 = $this.cf_1;
          _array__4zh2yp_6[i] = _array__4zh2yp_6[i] + q;
          var _array__4zh2yp_7 = $this.df_1;
          _array__4zh2yp_7[i] = _array__4zh2yp_7[i] + s;
          var ax = $this.be_1[i];
          var ay = $this.ce_1[i];
          var az = $this.de_1[i];
          var aw = $this.ee_1[i];
          var nx = ax + 0.5 * (p * aw + q * az - s * ay);
          var ny = ay + 0.5 * (q * aw + s * ax - p * az);
          var nz = az + 0.5 * (s * aw + p * ay - q * ax);
          var nw = aw - 0.5 * (p * ax + q * ay + s * az);
          // Inline function 'kotlin.math.sqrt' call
          var x = nx * nx + ny * ny + nz * nz + nw * nw;
          var l = 1 / Math.sqrt(x);
          $this.be_1[i] = nx * l;
          $this.ce_1[i] = ny * l;
          $this.de_1[i] = nz * l;
          $this.ee_1[i] = nw * l;
        }
      }
       while (inductionVariable < last);
  }
  function spring($this) {
    var t = $this.nf_1;
    var inductionVariable = 0;
    var last = t.q15_1;
    if (inductionVariable < last)
      $l$loop: do {
        var c = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var e = t.y15_1[c];
        if (e === 0.0)
          continue $l$loop;
        var a = t.r15_1[c];
        var b = t.s15_1[c];
        var inductionVariable_0 = 0;
        var last_0 = t.t15_1[c];
        if (inductionVariable_0 < last_0)
          $l$loop_0: do {
            var q = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            var p = imul(c, 4) + q | 0;
            if (t.g16_1[p] > -1.5 || t.f16_1[p] === 0.0)
              continue $l$loop_0;
            var o = imul(p, 39);
            var vn = along($this, t.a16_1, o, a, b, t.u15_1[c], t.v15_1[c], t.w15_1[c]);
            // Inline function 'kotlin.math.max' call
            var b_0 = t.c16_1[p] - t.a16_1[o + 12 | 0] * (vn + e * t.g16_1[p]);
            var j = Math.max(0.0, b_0);
            push($this, t.a16_1, o, a, b, t.u15_1[c], t.v15_1[c], t.w15_1[c], j - t.c16_1[p]);
            t.c16_1[p] = j;
            if (j > t.f16_1[p]) {
              t.f16_1[p] = j;
            }
          }
           while (inductionVariable_0 < last_0);
      }
       while (inductionVariable < last);
  }
  function tell($this) {
    var t = $this.nf_1;
    var inductionVariable = 0;
    var last = t.q15_1;
    if (inductionVariable < last)
      do {
        var c = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var j = 0.0;
        var inductionVariable_0 = 0;
        var last_0 = t.t15_1[c];
        if (inductionVariable_0 < last_0)
          do {
            var q = inductionVariable_0;
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            j = j + t.f16_1[imul(c, 4) + q | 0];
          }
           while (inductionVariable_0 < last_0);
        var a = t.r15_1[c];
        var b = t.s15_1[c];
        if (j > $this.ue_1[a]) {
          $this.ue_1[a] = j;
          $this.ve_1[a] = b;
        }
        if (j > $this.ue_1[b]) {
          $this.ue_1[b] = j;
          $this.ve_1[b] = a;
        }
      }
       while (inductionVariable < last);
  }
  function find($this, t, i) {
    var k = i;
    while (!(t[k] === k)) {
      t[k] = t[t[k]];
      k = t[k];
    }
    return k;
  }
  function join($this, up) {
    var t = $this.nf_1;
    var inductionVariable = 0;
    var last = t.q15_1;
    if (inductionVariable < last)
      $l$loop: do {
        var c = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a = t.r15_1[c];
        var b = t.s15_1[c];
        if ($this.le_1[a] === 0.0 || $this.le_1[b] === 0.0)
          continue $l$loop;
        var p = find($this, up, a);
        var q = find($this, up, b);
        if (!(p === q)) {
          // Inline function 'kotlin.math.max' call
          var tmp = Math.max(p, q);
          // Inline function 'kotlin.math.min' call
          up[tmp] = Math.min(p, q);
        }
      }
       while (inductionVariable < last);
  }
  function sleep($this, dt) {
    var any = false;
    var inductionVariable = 0;
    var last = $this.sd_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if ($this.td_1[i] && $this.le_1[i] > 0 && !$this.qe_1[i]) {
          var r = $this.n15(i);
          var v = $this.fe_1[i] * $this.fe_1[i] + $this.ge_1[i] * $this.ge_1[i] + $this.he_1[i] * $this.he_1[i] + ($this.ie_1[i] * $this.ie_1[i] + $this.je_1[i] * $this.je_1[i] + $this.ke_1[i] * $this.ke_1[i]) * r * r;
          if (v < 0.012) {
            var _array__4zh2yp = $this.re_1;
            _array__4zh2yp[i] = _array__4zh2yp[i] + dt;
          } else {
            $this.re_1[i] = 0.0;
          }
          if ($this.re_1[i] > 0.4)
            any = true;
        }
      }
       while (inductionVariable < last);
    if (!any)
      return Unit_instance;
    var inductionVariable_0 = 0;
    var last_0 = $this.sd_1;
    if (inductionVariable_0 < last_0)
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        $this.lg_1[i_0] = i_0;
      }
       while (inductionVariable_0 < last_0);
    join($this, $this.lg_1);
    var tmp = 0;
    var tmp_0 = $this.sd_1;
    var tmp_1 = new Float64Array(tmp_0);
    while (tmp < tmp_0) {
      tmp_1[tmp] = 9.0;
      tmp = tmp + 1 | 0;
    }
    var least = tmp_1;
    var inductionVariable_1 = 0;
    var last_1 = $this.sd_1;
    if (inductionVariable_1 < last_1)
      do {
        var i_1 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        if ($this.td_1[i_1] && $this.le_1[i_1] > 0 && !$this.qe_1[i_1]) {
          var k = find($this, $this.lg_1, i_1);
          if ($this.re_1[i_1] < least[k]) {
            least[k] = $this.re_1[i_1];
          }
        }
      }
       while (inductionVariable_1 < last_1);
    var base = -1;
    var inductionVariable_2 = 0;
    var last_2 = $this.sd_1;
    if (inductionVariable_2 < last_2)
      $l$loop: do {
        var i_2 = inductionVariable_2;
        inductionVariable_2 = inductionVariable_2 + 1 | 0;
        if ($this.td_1[i_2] && $this.le_1[i_2] > 0 && !$this.qe_1[i_2]) {
          var k_0 = find($this, $this.lg_1, i_2);
          if (least[k_0] <= 0.4 || moved($this, i_2))
            continue $l$loop;
          if (base < 0) {
            base = $this.te_1;
            $this.te_1 = $this.te_1 + $this.rd_1 | 0;
          }
          $this.qe_1[i_2] = true;
          $this.se_1[i_2] = (base + 1 | 0) + k_0 | 0;
          $this.fe_1[i_2] = 0.0;
          $this.ge_1[i_2] = 0.0;
          $this.he_1[i_2] = 0.0;
          $this.ie_1[i_2] = 0.0;
          $this.je_1[i_2] = 0.0;
          $this.ke_1[i_2] = 0.0;
        }
      }
       while (inductionVariable_2 < last_2);
    if ($this.te_1 > (2000000000 - imul($this.rd_1, 2) | 0))
      $this.te_1 = 0;
  }
  function moved($this, i) {
    return $this.mg_1;
  }
  function Companion_20() {
    Companion_instance_20 = this;
    this.i16_1 = 0.03;
    this.j16_1 = 0.004;
    this.k16_1 = 4.0;
    this.l16_1 = 0.7071067811865476;
    var tmp = this;
    // Inline function 'kotlin.doubleArrayOf' call
    tmp.m16_1 = new Float64Array([1.0, 0.7071067811865476, 0.0, -0.7071067811865476, -1.0, -0.7071067811865476, 0.0, 0.7071067811865476]);
  }
  var Companion_instance_20;
  function Companion_getInstance_20() {
    if (Companion_instance_20 == null)
      new Companion_20();
    return Companion_instance_20;
  }
  function face$put(out, c, px, py, pz) {
    out[imul(c._v, 3)] = px;
    out[imul(c._v, 3) + 1 | 0] = py;
    out[imul(c._v, 3) + 2 | 0] = pz;
    c._v = c._v + 1 | 0;
  }
  function cross$put(p, ax, ay, az, q, bx, by, bz, this$0, s, t) {
    var px = p[0] + ax * s;
    var py = p[1] + ay * s;
    var pz = p[2] + az * s;
    var rx = q[0] + bx * t;
    var ry = q[1] + by * t;
    var rz = q[2] + bz * t;
    var g = (rx - px) * this$0.yf_1 + (ry - py) * this$0.zf_1 + (rz - pz) * this$0.ag_1;
    if (g <= 0.03) {
      point(this$0, (px + rx) / 2, (py + ry) / 2, (pz + rz) / 2, g);
    }
  }
  function World(cap) {
    Companion_getInstance_20();
    cap = cap === VOID ? 250 : cap;
    this.rd_1 = cap;
    this.sd_1 = 0;
    this.td_1 = booleanArray(this.rd_1);
    this.ud_1 = new Int32Array(this.rd_1);
    this.vd_1 = new Float64Array(this.rd_1);
    this.wd_1 = new Float64Array(this.rd_1);
    this.xd_1 = new Float64Array(this.rd_1);
    this.yd_1 = new Float64Array(this.rd_1);
    this.zd_1 = new Float64Array(this.rd_1);
    this.ae_1 = new Float64Array(this.rd_1);
    this.be_1 = new Float64Array(this.rd_1);
    this.ce_1 = new Float64Array(this.rd_1);
    this.de_1 = new Float64Array(this.rd_1);
    this.ee_1 = new Float64Array(this.rd_1);
    this.fe_1 = new Float64Array(this.rd_1);
    this.ge_1 = new Float64Array(this.rd_1);
    this.he_1 = new Float64Array(this.rd_1);
    this.ie_1 = new Float64Array(this.rd_1);
    this.je_1 = new Float64Array(this.rd_1);
    this.ke_1 = new Float64Array(this.rd_1);
    this.le_1 = new Float64Array(this.rd_1);
    this.me_1 = new Float64Array(imul(this.rd_1, 3));
    this.ne_1 = new Float64Array(this.rd_1);
    this.oe_1 = new Float64Array(this.rd_1);
    this.pe_1 = new Float64Array(this.rd_1);
    this.qe_1 = booleanArray(this.rd_1);
    this.re_1 = new Float64Array(this.rd_1);
    this.se_1 = new Int32Array(this.rd_1);
    this.te_1 = 0;
    this.ue_1 = new Float64Array(this.rd_1);
    this.ve_1 = new Int32Array(this.rd_1);
    this.we_1 = new Float64Array(imul(this.rd_1, 9));
    this.xe_1 = new Float64Array(imul(this.rd_1, 6));
    this.ye_1 = new Float64Array(this.rd_1);
    this.ze_1 = new Float64Array(this.rd_1);
    this.af_1 = new Float64Array(this.rd_1);
    this.bf_1 = new Float64Array(this.rd_1);
    this.cf_1 = new Float64Array(this.rd_1);
    this.df_1 = new Float64Array(this.rd_1);
    this.ef_1 = new Float64Array(this.rd_1);
    this.ff_1 = new Float64Array(this.rd_1);
    this.gf_1 = new Float64Array(this.rd_1);
    this.hf_1 = new Float64Array(this.rd_1);
    this.if_1 = new Float64Array(this.rd_1);
    this.jf_1 = new Float64Array(this.rd_1);
    this.kf_1 = new Int32Array(this.rd_1);
    this.lf_1 = 0;
    this.mf_1 = 24.0;
    this.nf_1 = new Touch(1500);
    this.of_1 = new Touch(1500);
    var tmp = this;
    var tmp_0 = 0;
    var tmp_1 = imul(this.rd_1, this.rd_1);
    var tmp_2 = new Int32Array(tmp_1);
    while (tmp_0 < tmp_1) {
      tmp_2[tmp_0] = -1;
      tmp_0 = tmp_0 + 1 | 0;
    }
    tmp.pf_1 = tmp_2;
    this.qf_1 = 0;
    this.rf_1 = 0.0;
    this.sf_1 = 0.0;
    this.tf_1 = 0.0;
    this.uf_1 = new Float64Array(256);
    this.vf_1 = 0.0;
    this.wf_1 = 0;
    this.xf_1 = 0;
    this.yf_1 = 0.0;
    this.zf_1 = 0.0;
    this.ag_1 = 0.0;
    this.bg_1 = 0.0;
    this.cg_1 = 0.0;
    this.dg_1 = 0.0;
    this.eg_1 = new Float64Array(48);
    this.fg_1 = 0;
    this.gg_1 = new Float64Array(120);
    this.hg_1 = 0;
    this.ig_1 = new Float64Array(120);
    this.jg_1 = new Float64Array(6);
    this.kg_1 = new Float64Array(6);
    this.lg_1 = new Int32Array(this.rd_1);
    this.mg_1 = false;
  }
  protoOf(World).dd = function () {
    var inductionVariable = 0;
    var last = this.sd_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (this.td_1[i] && this.le_1[i] > 0 && !this.qe_1[i])
          return false;
      }
       while (inductionVariable < last);
    return true;
  };
  protoOf(World).n16 = function (kind, a, b, c, px, py, pz, mass, friction, spring, at) {
    var i = at >= 0 ? at : this.sd_1;
    if (i >= this.rd_1)
      return -1;
    if (i >= this.sd_1)
      this.sd_1 = i + 1 | 0;
    this.td_1[i] = true;
    this.ud_1[i] = kind;
    this.vd_1[i] = a;
    this.wd_1[i] = b;
    this.xd_1[i] = c;
    this.yd_1[i] = px;
    this.zd_1[i] = py;
    this.ae_1[i] = pz;
    this.be_1[i] = 0.0;
    this.ce_1[i] = 0.0;
    this.de_1[i] = 0.0;
    this.ee_1[i] = 1.0;
    this.fe_1[i] = 0.0;
    this.ge_1[i] = 0.0;
    this.he_1[i] = 0.0;
    this.ie_1[i] = 0.0;
    this.je_1[i] = 0.0;
    this.ke_1[i] = 0.0;
    this.ne_1[i] = friction;
    this.oe_1[i] = spring;
    this.pe_1[i] = 0.05;
    this.qe_1[i] = false;
    this.re_1[i] = 0.0;
    this.se_1[i] = 0;
    this.ue_1[i] = 0.0;
    this.ve_1[i] = -1;
    this.o16(i, mass);
    axes(this, i);
    return i;
  };
  protoOf(World).p16 = function (kind, a, b, c, px, py, pz, mass, friction, spring, at, $super) {
    friction = friction === VOID ? 0.6 : friction;
    spring = spring === VOID ? 0.0 : spring;
    at = at === VOID ? -1 : at;
    return $super === VOID ? this.n16(kind, a, b, c, px, py, pz, mass, friction, spring, at) : $super.n16.call(this, kind, a, b, c, px, py, pz, mass, friction, spring, at);
  };
  protoOf(World).o16 = function (i, m) {
    this.le_1[i] = m > 0 ? 1 / m : 0.0;
    var o = imul(i, 3);
    if (m <= 0) {
      this.me_1[o] = 0.0;
      this.me_1[o + 1 | 0] = 0.0;
      this.me_1[o + 2 | 0] = 0.0;
      return Unit_instance;
    }
    switch (this.ud_1[i]) {
      case 0:
        this.me_1[o] = 3 / (m * (this.wd_1[i] * this.wd_1[i] + this.xd_1[i] * this.xd_1[i]));
        this.me_1[o + 1 | 0] = 3 / (m * (this.vd_1[i] * this.vd_1[i] + this.xd_1[i] * this.xd_1[i]));
        this.me_1[o + 2 | 0] = 3 / (m * (this.vd_1[i] * this.vd_1[i] + this.wd_1[i] * this.wd_1[i]));
        break;
      case 1:
        var s = 12 / (m * (3 * this.vd_1[i] * this.vd_1[i] + 4 * this.wd_1[i] * this.wd_1[i]));
        this.me_1[o] = s;
        this.me_1[o + 1 | 0] = 2 / (m * this.vd_1[i] * this.vd_1[i]);
        this.me_1[o + 2 | 0] = s;
        break;
      default:
        var s_0 = 2.5 / (m * this.vd_1[i] * this.vd_1[i]);
        this.me_1[o] = s_0;
        this.me_1[o + 1 | 0] = s_0;
        this.me_1[o + 2 | 0] = s_0;
        break;
    }
  };
  protoOf(World).q16 = function (i, a, b, c, d) {
    // Inline function 'kotlin.math.sqrt' call
    var x = a * a + b * b + c * c + d * d;
    var l = 1 / Math.sqrt(x);
    this.be_1[i] = a * l;
    this.ce_1[i] = b * l;
    this.de_1[i] = c * l;
    this.ee_1[i] = d * l;
    axes(this, i);
  };
  protoOf(World).r16 = function (i) {
    this.td_1[i] = false;
    wakeNear(this, i);
  };
  protoOf(World).o15 = function (i) {
    if (!this.qe_1[i])
      return Unit_instance;
    var k = this.se_1[i];
    var inductionVariable = 0;
    var last = this.sd_1;
    if (inductionVariable < last)
      do {
        var j = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (this.qe_1[j] && this.se_1[j] === k) {
          this.qe_1[j] = false;
          this.re_1[j] = 0.0;
        }
      }
       while (inductionVariable < last);
  };
  protoOf(World).s16 = function () {
    this.te_1 = 0;
    var tmp = 0;
    var tmp_0 = this.rd_1;
    var tmp_1 = new Int32Array(tmp_0);
    while (tmp < tmp_0) {
      var tmp_2 = tmp;
      tmp_1[tmp_2] = tmp_2;
      tmp = tmp + 1 | 0;
    }
    var top = tmp_1;
    this.of_1.q15_1 = 0;
    this.nf_1.q15_1 = 0;
    collide(this, true);
    join(this, top);
    var inductionVariable = 0;
    var last = this.sd_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (this.le_1[i] > 0) {
          this.qe_1[i] = true;
          this.se_1[i] = 1 + find(this, top, i) | 0;
          this.fe_1[i] = 0.0;
          this.ge_1[i] = 0.0;
          this.he_1[i] = 0.0;
          this.ie_1[i] = 0.0;
          this.je_1[i] = 0.0;
          this.ke_1[i] = 0.0;
        }
      }
       while (inductionVariable < last);
    this.te_1 = this.rd_1 + 1 | 0;
    this.nf_1.q15_1 = 0;
  };
  protoOf(World).n15 = function (i) {
    var tmp;
    switch (this.ud_1[i]) {
      case 0:
        // Inline function 'kotlin.math.sqrt' call

        var x = this.vd_1[i] * this.vd_1[i] + this.wd_1[i] * this.wd_1[i] + this.xd_1[i] * this.xd_1[i];
        tmp = Math.sqrt(x);
        break;
      case 1:
        // Inline function 'kotlin.math.sqrt' call

        var x_0 = this.vd_1[i] * this.vd_1[i] + this.wd_1[i] * this.wd_1[i];
        tmp = Math.sqrt(x_0);
        break;
      default:
        tmp = this.vd_1[i];
        break;
    }
    return tmp;
  };
  protoOf(World).fd = function () {
    var inductionVariable = 0;
    var last = this.sd_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        this.ue_1[i] = 0.0;
        this.ve_1[i] = -1;
      }
       while (inductionVariable < last);
    var fast = false;
    var inductionVariable_0 = 0;
    var last_0 = this.sd_1;
    if (inductionVariable_0 < last_0)
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        if (this.td_1[i_0] && this.ud_1[i_0] === 2 && !this.qe_1[i_0] && this.fe_1[i_0] * this.fe_1[i_0] + this.ge_1[i_0] * this.ge_1[i_0] + this.he_1[i_0] * this.he_1[i_0] > 100)
          fast = true;
      }
       while (inductionVariable_0 < last_0);
    if (fast) {
      part_1(this, 1 / 120.0, 2);
      part_1(this, 1 / 120.0, 2);
    } else {
      part_1(this, 1 / 60.0, 4);
    }
  };
  protoOf(World).t16 = function (w) {
    this.sd_1 = w.sd_1;
    this.te_1 = w.te_1;
    var tmp0 = w.td_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination = this.td_1;
    var endIndex = tmp0.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp, destination, 0, 0, endIndex);
    var tmp0_0 = w.ud_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination_0 = this.ud_1;
    var endIndex_0 = tmp0_0.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_0 = tmp0_0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_0, destination_0, 0, 0, endIndex_0);
    var tmp0_1 = w.qe_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination_1 = this.qe_1;
    var endIndex_1 = tmp0_1.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_1 = tmp0_1;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_1, destination_1, 0, 0, endIndex_1);
    var tmp0_2 = w.se_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination_2 = this.se_1;
    var endIndex_2 = tmp0_2.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_2 = tmp0_2;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_2, destination_2, 0, 0, endIndex_2);
    var tmp0_3 = w.ve_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination_3 = this.ve_1;
    var endIndex_3 = tmp0_3.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_3 = tmp0_3;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_3, destination_3, 0, 0, endIndex_3);
    var _iterator__ex2g4s = listOf_0([to(w.vd_1, this.vd_1), to(w.wd_1, this.wd_1), to(w.xd_1, this.xd_1), to(w.yd_1, this.yd_1), to(w.zd_1, this.zd_1), to(w.ae_1, this.ae_1), to(w.be_1, this.be_1), to(w.ce_1, this.ce_1), to(w.de_1, this.de_1), to(w.ee_1, this.ee_1), to(w.fe_1, this.fe_1), to(w.ge_1, this.ge_1), to(w.he_1, this.he_1), to(w.ie_1, this.ie_1), to(w.je_1, this.je_1), to(w.ke_1, this.ke_1), to(w.le_1, this.le_1), to(w.me_1, this.me_1), to(w.ne_1, this.ne_1), to(w.oe_1, this.oe_1), to(w.pe_1, this.pe_1), to(w.re_1, this.re_1), to(w.ue_1, this.ue_1), to(w.we_1, this.we_1)]).f();
    while (_iterator__ex2g4s.g()) {
      var _destruct__k2r9zo = _iterator__ex2g4s.h();
      var a = _destruct__k2r9zo.za();
      var b = _destruct__k2r9zo.ab();
      // Inline function 'kotlin.collections.copyInto' call
      var endIndex_4 = a.length;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp_4 = a;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      arrayCopy(tmp_4, b, 0, 0, endIndex_4);
    }
    this.nf_1.q15_1 = 0;
    this.of_1.q15_1 = 0;
    this.lf_1 = 0;
  };
  var static_init_called_9;
  function static_init_9() {
    if (static_init_called_9)
      return Unit_instance;
    static_init_called_9 = true;
    Cue_NONE_instance = new Cue('NONE', 0);
    Cue_FIRE_instance = new Cue('FIRE', 1);
    Cue_HIT_instance = new Cue('HIT', 2);
    Cue_SHATTER_instance = new Cue('SHATTER', 3);
    Cue_POP_instance = new Cue('POP', 4);
    Cue_BOOM_instance = new Cue('BOOM', 5);
    Cue_SPLASH_instance = new Cue('SPLASH', 6);
    Cue_GONE_instance = new Cue('GONE', 7);
    Cue_SCARED_instance = new Cue('SCARED', 8);
    Cue_LOST_instance = new Cue('LOST', 9);
    Cue_LOAD_instance = new Cue('LOAD', 10);
    Cue_EMPTY_instance = new Cue('EMPTY', 11);
    Cue_WIN_instance = new Cue('WIN', 12);
    Cue_STUCK_instance = new Cue('STUCK', 13);
    Cue_TAP_instance = new Cue('TAP', 14);
    Cue_REFUSE_instance = new Cue('REFUSE', 15);
    Cue_COIN_instance = new Cue('COIN', 16);
    Cue_STAR_instance = new Cue('STAR', 17);
    Cue_UNLOCK_instance = new Cue('UNLOCK', 18);
    Cue_SWAP_instance = new Cue('SWAP', 19);
    Cue_BONUS_instance = new Cue('BONUS', 20);
  }
  var Cue_NONE_instance;
  var Cue_FIRE_instance;
  var Cue_HIT_instance;
  var Cue_SHATTER_instance;
  var Cue_POP_instance;
  var Cue_BOOM_instance;
  var Cue_SPLASH_instance;
  var Cue_GONE_instance;
  var Cue_SCARED_instance;
  var Cue_LOST_instance;
  var Cue_LOAD_instance;
  var Cue_EMPTY_instance;
  var Cue_WIN_instance;
  var Cue_STUCK_instance;
  var Cue_TAP_instance;
  var Cue_REFUSE_instance;
  var Cue_COIN_instance;
  var Cue_STAR_instance;
  var Cue_UNLOCK_instance;
  var Cue_SWAP_instance;
  var Cue_BONUS_instance;
  function Cue(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function Ball() {
    this.t10_1 = false;
    this.u10_1 = 0.0;
    this.v10_1 = 0.0;
    this.w10_1 = 0.0;
    this.x10_1 = 0.0;
    this.y10_1 = 0.0;
    this.z10_1 = 0.0;
    this.a11_1 = Shot_PLAIN_getInstance();
    this.b11_1 = -1;
    this.c11_1 = 0.36;
    this.d11_1 = 0;
  }
  function deal($this, ahead) {
    ahead = ahead === VOID ? 0 : ahead;
    var seen = 0;
    var inductionVariable = $this.pb_1;
    var last = $this.qb_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if ($this.rb_1[i] === 0 && $this.lb_1.qg_1.n(i - $this.pb_1 | 0).hd_1 >= 0)
          seen = seen | 1 << $this.lb_1.qg_1.n(i - $this.pb_1 | 0).hd_1;
      }
       while (inductionVariable < last);
    var n = 0;
    var inductionVariable_0 = 0;
    if (inductionVariable_0 < 24)
      do {
        var c = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        if ((seen >> c & 1) === 1) {
          n = n + 1 | 0;
        }
      }
       while (inductionVariable_0 < 24);
    if (n === 0)
      return coerceAtLeast($this.zb_1, 0);
    var k = (new SplittableRandom(add(multiply(numberToLong($this.lb_1.vg_1), new Long(7919, 0)), multiply(numberToLong($this.ub_1 + ahead | 0), new Long(104729, 0))))).q(n);
    var inductionVariable_1 = 0;
    if (inductionVariable_1 < 24)
      do {
        var c_0 = inductionVariable_1;
        inductionVariable_1 = inductionVariable_1 + 1 | 0;
        var tmp;
        if ((seen >> c_0 & 1) === 1) {
          var _unary__edvuaz = k;
          k = _unary__edvuaz - 1 | 0;
          tmp = _unary__edvuaz === 0;
        } else {
          tmp = false;
        }
        if (tmp)
          return c_0;
      }
       while (inductionVariable_1 < 24);
    return 0;
  }
  function shows($this, c) {
    var inductionVariable = $this.pb_1;
    var last = $this.qb_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if ($this.rb_1[i] === 0 && $this.lb_1.qg_1.n(i - $this.pb_1 | 0).hd_1 === c)
          return true;
      }
       while (inductionVariable < last);
    return false;
  }
  function rolling($this) {
    var inductionVariable = $this.qb_1;
    var last = $this.nb_1.sd_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if ($this.nb_1.td_1[i])
          return true;
      }
       while (inductionVariable < last);
    return false;
  }
  function keep_1($this) {
    var w = $this.nb_1;
    var inductionVariable = 0;
    var last = w.sd_1;
    if (inductionVariable < last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        $this.sc_1[i] = w.yd_1[i];
        $this.tc_1[i] = w.zd_1[i];
        $this.uc_1[i] = w.ae_1[i];
        $this.vc_1[imul(i, 4)] = w.be_1[i];
        $this.vc_1[imul(i, 4) + 1 | 0] = w.ce_1[i];
        $this.vc_1[imul(i, 4) + 2 | 0] = w.de_1[i];
        $this.vc_1[imul(i, 4) + 3 | 0] = w.ee_1[i];
      }
       while (inductionVariable < last);
    $this.wc_1 = $this.hc_1;
    $this.xc_1 = $this.ic_1;
  }
  function enter($this, b) {
    var i = -1;
    var inductionVariable = $this.qb_1;
    var last = $this.nb_1.rd_1;
    if (inductionVariable < last)
      $l$loop: do {
        var k = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (k >= $this.nb_1.sd_1 || !$this.nb_1.td_1[k]) {
          i = k;
          break $l$loop;
        }
      }
       while (inductionVariable < last);
    if (i < 0) {
      i = $this.qb_1;
      var inductionVariable_0 = $this.qb_1;
      var last_0 = $this.nb_1.rd_1;
      if (inductionVariable_0 < last_0)
        do {
          var k_0 = inductionVariable_0;
          inductionVariable_0 = inductionVariable_0 + 1 | 0;
          if ($this.oc_1[k_0] > $this.oc_1[i])
            i = k_0;
        }
         while (inductionVariable_0 < last_0);
    }
    $this.nb_1.n16(2, b.c11_1, b.c11_1, b.c11_1, b.u10_1 * $this.hc_1 + b.w10_1 * $this.ic_1, b.v10_1, b.w10_1 * $this.hc_1 - b.u10_1 * $this.ic_1, b.a11_1.equals(Shot_GIANT_getInstance()) ? 1.15 * 5 : 1.15, 0.5, 0.15, i);
    $this.nb_1.fe_1[i] = b.x10_1 * $this.hc_1 + b.z10_1 * $this.ic_1;
    $this.nb_1.ge_1[i] = b.y10_1;
    $this.nb_1.he_1[i] = b.z10_1 * $this.hc_1 - b.x10_1 * $this.ic_1;
    $this.lc_1[i] = b.a11_1;
    $this.mc_1[i] = b.b11_1;
    $this.nc_1[i] = false;
    $this.oc_1[i] = 0;
    $this.pc_1[i] = 0;
    b.t10_1 = false;
    $this.sc_1[i] = $this.nb_1.yd_1[i];
    $this.tc_1[i] = $this.nb_1.zd_1[i];
    $this.uc_1[i] = $this.nb_1.ae_1[i];
    $this.vc_1[imul(i, 4) + 3 | 0] = 1.0;
    $this.vc_1[imul(i, 4)] = 0.0;
    $this.vc_1[imul(i, 4) + 1 | 0] = 0.0;
    $this.vc_1[imul(i, 4) + 2 | 0] = 0.0;
  }
  function upright($this) {
    if ($this.ec_1 === 0)
      return Unit_instance;
    var w = $this.nb_1;
    var inductionVariable = $this.pb_1;
    var last = $this.qb_1;
    if (inductionVariable < last)
      $l$loop_0: do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if ($this.rb_1[i] === 0 && $this.qd(i).gd_1.equals(Mat_FRIEND_getInstance()) && !w.qe_1[i]) {
          if ($this.bc_1 > 0) {
            w.fe_1[i] = 0.0;
            w.he_1[i] = 0.0;
            // Inline function 'kotlin.math.min' call
            var a = w.ge_1[i];
            var tmp$ret$0 = Math.min(a, 0.0);
            w.ge_1[i] = tmp$ret$0;
            w.ie_1[i] = 0.0;
            w.je_1[i] = 0.0;
            w.ke_1[i] = 0.0;
            continue $l$loop_0;
          }
          var o = imul(i, 9);
          var ax = w.we_1[o + 3 | 0];
          var ay = w.we_1[o + 4 | 0];
          var az = w.we_1[o + 5 | 0];
          if (ay > 0.9995)
            continue $l$loop_0;
          var tx = -az;
          var tz = ax;
          if (ay < 0) {
            // Inline function 'kotlin.math.sqrt' call
            var x = tx * tx + tz * tz;
            var l = Math.sqrt(x);
            if (l < 0.05) {
              tx = 1.0;
              tz = 0.0;
            } else {
              tx = tx / l;
              tz = tz / l;
            }
          }
          w.ie_1[i] = (w.ie_1[i] + tx * 1.1) * 0.95;
          w.ke_1[i] = (w.ke_1[i] + tz * 1.1) * 0.95;
        }
      }
       while (inductionVariable < last);
  }
  function after($this) {
    var w = $this.nb_1;
    var inductionVariable = $this.qb_1;
    var last = w.sd_1;
    if (inductionVariable < last)
      $l$loop_2: do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (w.td_1[i]) {
          var hit = w.ue_1[i];
          if (hit > 0 && $this.oc_1[i] === 0) {
            $this.oc_1[i] = 1;
          }
          if (hit > 0.8) {
            var j = w.ve_1[i];
            if (hit > 2) {
              knock($this, j, i, hit);
            }
            var tmp;
            var tmp_0;
            if (!$this.nc_1[i]) {
              var containsLower = $this.pb_1;
              tmp_0 = j < $this.qb_1 ? containsLower <= j : false;
            } else {
              tmp_0 = false;
            }
            if (tmp_0) {
              tmp = $this.rb_1[j] === 0;
            } else {
              tmp = false;
            }
            if (tmp) {
              if ($this.lc_1[i].equals(Shot_BOMB_getInstance())) {
                $this.nc_1[i] = true;
                boom($this, w.yd_1[i], w.zd_1[i], w.ae_1[i], 2.3, 17.0, i);
                drop_0($this, i);
                continue $l$loop_2;
              } else if ($this.mb_1.equals(Rule_COLOR_getInstance()) && $this.qd(j).hd_1 >= 0 && ($this.lc_1[i].equals(Shot_RAINBOW_getInstance()) || $this.mc_1[i] === $this.qd(j).hd_1)) {
                $this.nc_1[i] = true;
                pop($this, j);
                $this.ob_1.u16(Cue_GONE_getInstance(), $this.ng(w.yd_1[i], w.ae_1[i]), w.zd_1[i], $this.og(w.yd_1[i], w.ae_1[i]), 0.0, $this.mc_1[i]);
                drop_0($this, i);
                continue $l$loop_2;
              } else if (!$this.lc_1[i].equals(Shot_RAINBOW_getInstance())) {
                $this.nc_1[i] = true;
              }
            } else {
              if ($this.lc_1[i].equals(Shot_BOMB_getInstance()) && !$this.nc_1[i] && hit > 4) {
                $this.nc_1[i] = true;
                boom($this, w.yd_1[i], w.zd_1[i], w.ae_1[i], 2.3, 17.0, i);
                drop_0($this, i);
                continue $l$loop_2;
              }
            }
          }
          if (w.zd_1[i] < -5.0) {
            $this.ob_1.u16(Cue_SPLASH_getInstance(), $this.ng(w.yd_1[i], w.ae_1[i]), -5.0, $this.og(w.yd_1[i], w.ae_1[i]), $this.lc_1[i].equals(Shot_GIANT_getInstance()) ? 2.0 : 1.0);
            drop_0($this, i);
            continue $l$loop_2;
          }
          if ($this.oc_1[i] > 0) {
            if (w.fe_1[i] * w.fe_1[i] + w.ge_1[i] * w.ge_1[i] + w.he_1[i] * w.he_1[i] < 1.0) {
              var _array__4zh2yp = $this.pc_1;
              _array__4zh2yp[i] = _array__4zh2yp[i] + 1 | 0;
            } else {
              $this.pc_1[i] = 0;
            }
          }
          var tmp_1;
          if ($this.oc_1[i] > 0) {
            var tmp_2;
            var _array__4zh2yp_0 = $this.oc_1;
            _array__4zh2yp_0[i] = _array__4zh2yp_0[i] + 1 | 0;
            if (_array__4zh2yp_0[i] > 110) {
              tmp_2 = true;
            } else {
              tmp_2 = $this.pc_1[i] >= 20;
            }
            tmp_1 = tmp_2;
          } else {
            tmp_1 = false;
          }
          if (tmp_1) {
            $this.ob_1.u16(Cue_GONE_getInstance(), $this.ng(w.yd_1[i], w.ae_1[i]), w.zd_1[i], $this.og(w.yd_1[i], w.ae_1[i]), 1.0);
            drop_0($this, i);
          }
        }
      }
       while (inductionVariable < last);
    var inductionVariable_0 = $this.pb_1;
    var last_0 = $this.qb_1;
    if (inductionVariable_0 < last_0)
      $l$loop_4: do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        if ($this.rb_1[i_0] === 2 || w.qe_1[i_0])
          continue $l$loop_4;
        var p = $this.qd(i_0);
        var b = w.ue_1[i_0];
        if ($this.rb_1[i_0] === 0) {
          var by = w.ve_1[i_0];
          if (b > 2.2 && by < $this.qb_1) {
            knock($this, i_0, by, b);
          }
          if (p.gd_1.b15_1 > 0 && b > p.gd_1.b15_1 && $this.qc_1[i_0] === 0) {
            if (p.gd_1.equals(Mat_TNT_getInstance())) {
              $this.qc_1[i_0] = 1;
            } else {
              shatter($this, i_0);
              continue $l$loop_4;
            }
          }
          if (p.gd_1.equals(Mat_FRIEND_getInstance()) && b > 3 && $this.rc_1[i_0] < $this.vb_1) {
            $this.rc_1[i_0] = $this.vb_1 + 40 | 0;
            $this.ob_1.u16(Cue_SCARED_getInstance(), $this.ng(w.yd_1[i_0], w.ae_1[i_0]), w.zd_1[i_0] + 0.6, $this.og(w.yd_1[i_0], w.ae_1[i_0]));
          }
          if (w.zd_1[i_0] < $this.sb_1 - 1.2) {
            $this.rb_1[i_0] = 1;
            if (p.gd_1.equals(Mat_FRIEND_getInstance())) {
              $this.dc_1 = true;
              $this.wb_1 = 0;
              $this.ob_1.u16(Cue_LOST_getInstance(), $this.ng(w.yd_1[i_0], w.ae_1[i_0]), w.zd_1[i_0], $this.og(w.yd_1[i_0], w.ae_1[i_0]));
            } else {
              $this.gc_1 = $this.gc_1 - 1 | 0;
              $this.wb_1 = 0;
              $this.ob_1.v16(Cue_BONUS_getInstance(), $this.ng(w.yd_1[i_0], w.ae_1[i_0]), w.zd_1[i_0], $this.og(w.yd_1[i_0], w.ae_1[i_0]), 0.0, p.hd_1, p.gd_1.r1_1);
            }
          }
        }
        if (w.zd_1[i_0] < -5.0) {
          $this.rb_1[i_0] = 2;
          w.r16(i_0);
          var tmp_3 = Cue_SPLASH_getInstance();
          var tmp_4 = $this.ng(w.yd_1[i_0], w.ae_1[i_0]);
          var tmp_5 = $this.og(w.yd_1[i_0], w.ae_1[i_0]);
          // Inline function 'kotlin.math.min' call
          var b_0 = 0.5 + p.e15();
          var tmp$ret$0 = Math.min(2.0, b_0);
          $this.ob_1.v16(tmp_3, tmp_4, -5.0, tmp_5, tmp$ret$0, p.hd_1, p.gd_1.r1_1);
        }
      }
       while (inductionVariable_0 < last_0);
  }
  function knock($this, i, by, b) {
    if (i < 0)
      return Unit_instance;
    var at = by >= $this.qb_1 ? by : i;
    var m = i >= $this.pb_1 && i < $this.qb_1 ? $this.qd(i).gd_1.r1_1 : -1;
    if ($this.bd_1 === $this.vb_1 && b < 8)
      return Unit_instance;
    $this.bd_1 = $this.vb_1;
    var w = $this.nb_1;
    $this.ob_1.v16(Cue_HIT_getInstance(), $this.ng(w.yd_1[at], w.ae_1[at]), w.zd_1[at], $this.og(w.yd_1[at], w.ae_1[at]), b, m >= 0 ? $this.qd(i).hd_1 : -1, m);
  }
  function drop_0($this, i) {
    $this.nb_1.r16(i);
    $this.oc_1[i] = 0;
  }
  function gone($this, i) {
    $this.rb_1[i] = 2;
    $this.nb_1.r16(i);
    if (!$this.qd(i).gd_1.equals(Mat_FRIEND_getInstance())) {
      $this.gc_1 = $this.gc_1 - 1 | 0;
      $this.wb_1 = 0;
    }
  }
  function shatter($this, i) {
    var w = $this.nb_1;
    $this.ob_1.v16(Cue_SHATTER_getInstance(), $this.ng(w.yd_1[i], w.ae_1[i]), w.zd_1[i], $this.og(w.yd_1[i], w.ae_1[i]), $this.qd(i).d15(), $this.qd(i).hd_1, $this.qd(i).gd_1.r1_1);
    gone($this, i);
  }
  function blast($this, i) {
    var w = $this.nb_1;
    var x = w.yd_1[i];
    var y = w.zd_1[i];
    var z = w.ae_1[i];
    gone($this, i);
    boom($this, x, y, z, 2.4, 19.0, i);
  }
  function boom($this, x, y, z, reach, power, self_0) {
    var w = $this.nb_1;
    $this.ob_1.u16(Cue_BOOM_getInstance(), $this.ng(x, z), y, $this.og(x, z), reach);
    var inductionVariable = $this.pb_1;
    var last = w.sd_1;
    if (inductionVariable < last)
      $l$loop_2: do {
        var j = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        if (j === self_0 || !w.td_1[j])
          continue $l$loop_2;
        var ex = w.yd_1[j] - x;
        var ey = w.zd_1[j] - y + 0.25;
        var ez = w.ae_1[j] - z;
        // Inline function 'kotlin.math.sqrt' call
        var x_0 = ex * ex + ey * ey + ez * ez;
        var d = Math.sqrt(x_0);
        var r = reach + w.n15(j) * 0.5;
        if (d > r)
          continue $l$loop_2;
        var near = 1 - d / r * 0.75;
        if (j < $this.qb_1 && $this.rb_1[j] === 0) {
          var m = $this.qd(j).gd_1;
          if (m.equals(Mat_TNT_getInstance())) {
            if ($this.qc_1[j] === 0) {
              $this.qc_1[j] = 5 + numberToInt(d * 4) | 0;
            }
          } else if (m.equals(Mat_GLASS_getInstance()) || (m.equals(Mat_ICE_getInstance()) && near > 0.45)) {
            shatter($this, j);
            continue $l$loop_2;
          }
          if (m.equals(Mat_FRIEND_getInstance()) && $this.bc_1 > 0)
            continue $l$loop_2;
        }
        w.o15(j);
        var tmp = power * near / (d + 0.2);
        // Inline function 'kotlin.math.max' call
        var b = 1 / w.le_1[j];
        // Inline function 'kotlin.math.sqrt' call
        var x_1 = Math.max(0.35, b);
        var s = tmp / Math.sqrt(x_1) * 0.8;
        var _array__4zh2yp = w.fe_1;
        _array__4zh2yp[j] = _array__4zh2yp[j] + ex * s;
        var _array__4zh2yp_0 = w.ge_1;
        _array__4zh2yp_0[j] = _array__4zh2yp_0[j] + (ey * s + 1.5 * near);
        var _array__4zh2yp_1 = w.he_1;
        _array__4zh2yp_1[j] = _array__4zh2yp_1[j] + ez * s;
        var _array__4zh2yp_2 = w.ie_1;
        _array__4zh2yp_2[j] = _array__4zh2yp_2[j] + ez * s * 0.5;
        var _array__4zh2yp_3 = w.ke_1;
        _array__4zh2yp_3[j] = _array__4zh2yp_3[j] - ex * s * 0.5;
      }
       while (inductionVariable < last);
    $this.wb_1 = 0;
  }
  function pop($this, j) {
    var w = $this.nb_1;
    var n = $this.wg(j, $this.cd_1);
    var inductionVariable = 0;
    if (inductionVariable < n)
      do {
        var k = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var i = $this.cd_1[k];
        $this.ob_1.v16(Cue_POP_getInstance(), $this.ng(w.yd_1[i], w.ae_1[i]), w.zd_1[i], $this.og(w.yd_1[i], w.ae_1[i]), k, $this.qd(i).hd_1, $this.qd(i).gd_1.r1_1);
      }
       while (inductionVariable < n);
    var inductionVariable_0 = 0;
    if (inductionVariable_0 < n)
      do {
        var k_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        gone($this, $this.cd_1[k_0]);
      }
       while (inductionVariable_0 < n);
  }
  function Companion_21() {
    this.w16_1 = 0.016666666666666666;
    this.x16_1 = 7;
    this.y16_1 = 9;
    this.z16_1 = 0.0;
    this.a17_1 = 1.1;
    this.b17_1 = 9.4;
    this.c17_1 = 30.0;
    this.d17_1 = 20.3;
    this.e17_1 = 0.36;
    this.f17_1 = 0.8;
    this.g17_1 = 1.15;
    this.h17_1 = 0.22;
    this.i17_1 = -5.0;
    this.j17_1 = 14;
    this.k17_1 = 110;
    this.l17_1 = 20;
    this.m17_1 = 5.2;
  }
  var Companion_instance_21;
  function Companion_getInstance_21() {
    return Companion_instance_21;
  }
  function note$put(s, v) {
    s.h6(toString_2(v, 36)).i6(_Char___init__impl__6a9atx(46));
  }
  function Siege(level, rule) {
    this.lb_1 = level;
    this.mb_1 = rule;
    this.nb_1 = new World((imul(this.lb_1.pg_1.i(), 2) + this.lb_1.qg_1.i() | 0) + 7 | 0);
    this.ob_1 = new Cues();
    this.pb_1 = this.lb_1.pg_1.i();
    this.qb_1 = this.pb_1 + this.lb_1.qg_1.i() | 0;
    this.rb_1 = new Int32Array(this.qb_1);
    var tmp = this;
    // Inline function 'kotlin.collections.minOf' call
    var iterator = this.lb_1.pg_1.f();
    if (!iterator.g())
      throw NoSuchElementException_init_$Create$();
    var minValue = iterator.h().n10_1;
    while (iterator.g()) {
      var v = iterator.h().n10_1;
      if (compareTo_0(minValue, v) > 0) {
        minValue = v;
      }
    }
    tmp.sb_1 = minValue / 100.0;
    this.tb_1 = this.lb_1.rg_1;
    this.ub_1 = 0;
    this.vb_1 = 0;
    this.wb_1 = 0;
    this.xb_1 = 0;
    this.yb_1 = Shot_PLAIN_getInstance();
    this.zb_1 = -1;
    this.ac_1 = -1;
    this.bc_1 = 0;
    this.cc_1 = 0;
    this.dc_1 = false;
    var tmp_0 = this;
    var tmp0 = this.lb_1.qg_1;
    var tmp$ret$3;
    $l$block: {
      // Inline function 'kotlin.collections.count' call
      var tmp_1;
      if (isInterface(tmp0, Collection)) {
        tmp_1 = tmp0.p();
      } else {
        tmp_1 = false;
      }
      if (tmp_1) {
        tmp$ret$3 = 0;
        break $l$block;
      }
      var count = 0;
      var _iterator__ex2g4s = tmp0.f();
      while (_iterator__ex2g4s.g()) {
        var element = _iterator__ex2g4s.h();
        if (element.gd_1.equals(Mat_FRIEND_getInstance())) {
          count = count + 1 | 0;
          checkCountOverflow(count);
        }
      }
      tmp$ret$3 = count;
    }
    tmp_0.ec_1 = tmp$ret$3;
    this.fc_1 = this.lb_1.qg_1.i() - this.ec_1 | 0;
    this.gc_1 = this.fc_1;
    this.hc_1 = 1.0;
    this.ic_1 = 0.0;
    this.jc_1 = 0;
    var tmp_2 = this;
    var tmp_3 = 0;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_4 = Array(9);
    while (tmp_3 < 9) {
      tmp_4[tmp_3] = new Ball();
      tmp_3 = tmp_3 + 1 | 0;
    }
    tmp_2.kc_1 = tmp_4;
    var tmp_5 = this;
    var tmp_6 = 0;
    var tmp_7 = this.nb_1.rd_1;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_8 = Array(tmp_7);
    while (tmp_6 < tmp_7) {
      tmp_8[tmp_6] = Shot_PLAIN_getInstance();
      tmp_6 = tmp_6 + 1 | 0;
    }
    tmp_5.lc_1 = tmp_8;
    var tmp_9 = this;
    var tmp_10 = 0;
    var tmp_11 = this.nb_1.rd_1;
    var tmp_12 = new Int32Array(tmp_11);
    while (tmp_10 < tmp_11) {
      tmp_12[tmp_10] = -1;
      tmp_10 = tmp_10 + 1 | 0;
    }
    tmp_9.mc_1 = tmp_12;
    this.nc_1 = booleanArray(this.nb_1.rd_1);
    this.oc_1 = new Int32Array(this.nb_1.rd_1);
    this.pc_1 = new Int32Array(this.nb_1.rd_1);
    this.qc_1 = new Int32Array(this.qb_1);
    this.rc_1 = new Int32Array(this.qb_1);
    this.sc_1 = new Float64Array(this.nb_1.rd_1);
    this.tc_1 = new Float64Array(this.nb_1.rd_1);
    this.uc_1 = new Float64Array(this.nb_1.rd_1);
    this.vc_1 = new Float64Array(imul(this.nb_1.rd_1, 4));
    this.wc_1 = 1.0;
    this.xc_1 = 0.0;
    var w = this.nb_1;
    var _iterator__ex2g4s_0 = this.lb_1.pg_1.f();
    while (_iterator__ex2g4s_0.g()) {
      var s = _iterator__ex2g4s_0.h();
      w.p16(s.l10_1 ? 1 : 0, s.p10_1 / 100.0, 0.22, s.q10_1 / 100.0, s.m10_1 / 100.0, s.n10_1 / 100.0 - 0.22, s.o10_1 / 100.0, 0.0, 0.75);
    }
    var _iterator__ex2g4s_1 = this.lb_1.qg_1.f();
    while (_iterator__ex2g4s_1.g()) {
      var p = _iterator__ex2g4s_1.h();
      var i = w.p16(p.id_1, p.jd_1 / 100.0, p.kd_1 / 100.0, p.ld_1 / 100.0, p.md_1 / 100.0, p.nd_1 / 100.0, p.od_1 / 100.0, p.e15(), p.gd_1.a15_1);
      if (!(p.pd_1 === 0)) {
        var c = Turn_getInstance().m15(p.pd_1);
        var s_0 = Turn_getInstance().l15(p.pd_1);
        // Inline function 'kotlin.math.max' call
        var b = (1 + c) / 2;
        // Inline function 'kotlin.math.sqrt' call
        var x = Math.max(0.0, b);
        var h = Math.sqrt(x);
        w.q16(i, 0.0, h > 1.0E-6 ? s_0 / (2 * h) : 1.0, 0.0, h);
      }
    }
    w.s16();
    w.mg_1 = false;
    if (this.mb_1.equals(Rule_COLOR_getInstance())) {
      this.zb_1 = deal(this);
      this.ac_1 = deal(this, 1);
    }
    keep_1(this);
    this.yc_1 = new Float64Array(3);
    this.zc_1 = 0.0;
    this.ad_1 = 1.0;
    this.bd_1 = 0;
    var tmp_13 = this;
    // Inline function 'kotlin.math.max' call
    var b_0 = this.qb_1;
    var tmp$ret$12 = Math.max(1, b_0);
    tmp_13.cd_1 = new Int32Array(tmp$ret$12);
  }
  protoOf(Siege).qd = function (i) {
    return this.lb_1.qg_1.n(i - this.pb_1 | 0);
  };
  protoOf(Siege).ed = function () {
    return this.gc_1 === 0 && !this.dc_1;
  };
  protoOf(Siege).dd = function () {
    var tmp;
    var tmp_0;
    if (this.nb_1.dd()) {
      var tmp0 = this.kc_1;
      var tmp$ret$0;
      $l$block: {
        // Inline function 'kotlin.collections.none' call
        var inductionVariable = 0;
        var last = tmp0.length;
        while (inductionVariable < last) {
          var element = tmp0[inductionVariable];
          inductionVariable = inductionVariable + 1 | 0;
          if (element.t10_1) {
            tmp$ret$0 = false;
            break $l$block;
          }
        }
        tmp$ret$0 = true;
      }
      tmp_0 = tmp$ret$0;
    } else {
      tmp_0 = false;
    }
    if (tmp_0) {
      tmp = !rolling(this);
    } else {
      tmp = false;
    }
    return tmp;
  };
  protoOf(Siege).cq = function () {
    return !this.ed() && (this.dc_1 && this.wb_1 > 50 || (this.tb_1 === 0 && !this.yb_1.equals(Shot_TRIPLE_getInstance()) && (this.dd() || this.wb_1 > 420)));
  };
  protoOf(Siege).mp = function () {
    return this.xb_1 === 0 && this.tb_1 > 0 && !this.ed() && !this.dc_1;
  };
  protoOf(Siege).bh = function () {
    if (!this.mb_1.equals(Rule_COLOR_getInstance()) || this.zb_1 === this.ac_1 || this.tb_1 < 2)
      return false;
    var c = this.zb_1;
    this.zb_1 = this.ac_1;
    this.ac_1 = c;
    this.ob_1.u16(Cue_SWAP_getInstance(), 0.0, 0.0, 0.0, 0.0, this.zb_1);
    return true;
  };
  protoOf(Siege).ur = function (n) {
    this.tb_1 = this.tb_1 + n | 0;
    this.wb_1 = 0;
    if (this.mb_1.equals(Rule_COLOR_getInstance()) && !shows(this, this.zb_1))
      this.zb_1 = deal(this);
  };
  protoOf(Siege).n17 = function (px, py, pz, out, speed) {
    var ex = px - 0.0;
    var ey = py - 1.1;
    var ez = pz - 9.4;
    // Inline function 'kotlin.math.sqrt' call
    var x = ex * ex + ez * ez;
    var d = Math.sqrt(x);
    if (d < 0.5)
      return false;
    var g = this.nb_1.mf_1;
    var v2 = speed * speed;
    var k = v2 * v2 - g * (g * d * d + 2 * ey * v2);
    var tmp;
    if (k > 0) {
      // Inline function 'kotlin.math.sqrt' call
      tmp = (v2 - Math.sqrt(k)) / (g * d);
    } else {
      tmp = v2 / (g * d);
    }
    var tan = tmp;
    // Inline function 'kotlin.math.sqrt' call
    var x_0 = 1 + tan * tan;
    var c = 1 / Math.sqrt(x_0);
    out[0] = ex / d * c * speed;
    out[1] = tan * c * speed;
    out[2] = ez / d * c * speed;
    return k > 0;
  };
  protoOf(Siege).e11 = function (px, py, pz, out, speed, $super) {
    speed = speed === VOID ? 30.0 : speed;
    return $super === VOID ? this.n17(px, py, pz, out, speed) : $super.n17.call(this, px, py, pz, out, speed);
  };
  protoOf(Siege).yg = function (ax, ay, az) {
    if (!this.mp())
      return false;
    var what = this.yb_1;
    this.yb_1 = Shot_PLAIN_getInstance();
    this.e11(ax / 100.0, ay / 100.0, az / 100.0, this.yc_1);
    var c = this.zb_1;
    var progression = what.equals(Shot_TRIPLE_getInstance()) ? numberRangeToNumber(-1, 1) : numberRangeToNumber(0, 0);
    var inductionVariable = progression.x9_1;
    var last = progression.y9_1;
    if (inductionVariable <= last)
      $l$loop: do {
        var k = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var tmp0 = this.kc_1;
        var tmp$ret$0;
        $l$block: {
          // Inline function 'kotlin.collections.firstOrNull' call
          var inductionVariable_0 = 0;
          var last_0 = tmp0.length;
          while (inductionVariable_0 < last_0) {
            var element = tmp0[inductionVariable_0];
            inductionVariable_0 = inductionVariable_0 + 1 | 0;
            if (!element.t10_1) {
              tmp$ret$0 = element;
              break $l$block;
            }
          }
          tmp$ret$0 = null;
        }
        var tmp0_elvis_lhs = tmp$ret$0;
        var tmp;
        if (tmp0_elvis_lhs == null) {
          break $l$loop;
        } else {
          tmp = tmp0_elvis_lhs;
        }
        var b = tmp;
        b.t10_1 = true;
        b.a11_1 = what;
        b.b11_1 = what.equals(Shot_PLAIN_getInstance()) || what.equals(Shot_TRIPLE_getInstance()) ? c : -1;
        b.c11_1 = what.equals(Shot_GIANT_getInstance()) ? 0.8 : 0.36;
        b.u10_1 = 0.0;
        b.v10_1 = 1.1;
        b.w10_1 = 9.4;
        b.d11_1 = 0;
        var s = k * 0.085;
        b.x10_1 = this.yc_1[0] - this.yc_1[2] * s;
        b.y10_1 = this.yc_1[1];
        b.z10_1 = this.yc_1[2] + this.yc_1[0] * s;
      }
       while (!(k === last));
    this.tb_1 = this.tb_1 - 1 | 0;
    this.ub_1 = this.ub_1 + 1 | 0;
    this.xb_1 = 14;
    this.wb_1 = 0;
    this.ob_1.u16(Cue_FIRE_getInstance(), 0.0, 1.1, 9.4, what.equals(Shot_PLAIN_getInstance()) ? 0.0 : 1.0, c);
    if (this.mb_1.equals(Rule_COLOR_getInstance())) {
      this.zb_1 = shows(this, this.ac_1) ? this.ac_1 : deal(this);
      this.ac_1 = deal(this, 1);
    }
    if (this.cc_1 > 0) {
      this.cc_1 = this.cc_1 - 1 | 0;
    }
    return true;
  };
  protoOf(Siege).f14 = function (dt) {
    this.zc_1 = this.zc_1 + dt;
    var k = 0;
    while (this.zc_1 >= 0.016666666666666666) {
      this.zc_1 = this.zc_1 - 0.016666666666666666;
      var _unary__edvuaz = k;
      k = _unary__edvuaz + 1 | 0;
      if (_unary__edvuaz < 4) {
        this.fd();
      }
    }
    this.ad_1 = this.zc_1 / 0.016666666666666666;
  };
  protoOf(Siege).fd = function () {
    var w = this.nb_1;
    keep_1(this);
    this.vb_1 = this.vb_1 + 1 | 0;
    this.wb_1 = this.wb_1 + 1 | 0;
    if (this.xb_1 > 0) {
      this.xb_1 = this.xb_1 - 1 | 0;
    }
    if (!(this.lb_1.tg_1 === 0) && this.cc_1 === 0) {
      var sign = this.lb_1.ug_1 > 0 && ((this.jc_1 / this.lb_1.ug_1 | 0) % 2 | 0) === 1 ? -1 : 1;
      this.jc_1 = this.jc_1 + 1 | 0;
      var a = imul(this.lb_1.tg_1, sign) / 4096.0;
      var c = 1 - a * a / 2;
      var x = this.hc_1 * c - this.ic_1 * a;
      var y = this.ic_1 * c + this.hc_1 * a;
      // Inline function 'kotlin.math.sqrt' call
      var x_0 = x * x + y * y;
      var l = 1 / Math.sqrt(x_0);
      this.hc_1 = x * l;
      this.ic_1 = y * l;
    }
    var indexedObject = this.kc_1;
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var b = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      if (b.t10_1) {
        b.y10_1 = b.y10_1 - w.mf_1 * 0.016666666666666666;
        b.u10_1 = b.u10_1 + b.x10_1 * 0.016666666666666666;
        b.v10_1 = b.v10_1 + b.y10_1 * 0.016666666666666666;
        b.w10_1 = b.w10_1 + b.z10_1 * 0.016666666666666666;
        b.d11_1 = b.d11_1 + 1 | 0;
        if (b.w10_1 < 5.2) {
          enter(this, b);
        } else if (b.v10_1 < -5.0) {
          b.t10_1 = false;
          this.ob_1.u16(Cue_SPLASH_getInstance(), b.u10_1, -5.0, b.w10_1, 1.0);
        }
      }
    }
    if (!w.dd() || rolling(this)) {
      upright(this);
      w.fd();
      after(this);
    }
    var inductionVariable_0 = this.pb_1;
    var last_0 = this.qb_1;
    if (inductionVariable_0 < last_0)
      do {
        var i = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        var tmp;
        var tmp_0;
        if (this.qc_1[i] > 0) {
          var _array__4zh2yp = this.qc_1;
          _array__4zh2yp[i] = _array__4zh2yp[i] - 1 | 0;
          tmp_0 = _array__4zh2yp[i] === 0;
        } else {
          tmp_0 = false;
        }
        if (tmp_0) {
          tmp = this.rb_1[i] === 0;
        } else {
          tmp = false;
        }
        if (tmp) {
          blast(this, i);
        }
      }
       while (inductionVariable_0 < last_0);
    if (this.gc_1 === 0 && this.wb_1 < 10000)
      this.wb_1 = 10000;
  };
  protoOf(Siege).ng = function (x, z) {
    return x * this.hc_1 - z * this.ic_1;
  };
  protoOf(Siege).og = function (x, z) {
    return x * this.ic_1 + z * this.hc_1;
  };
  protoOf(Siege).wg = function (from, out) {
    var w = this.nb_1;
    var c = this.qd(from).hd_1;
    var n = 1;
    out[0] = from;
    var k = 0;
    var seen = booleanArray(this.qb_1);
    seen[from] = true;
    while (k < n) {
      var _unary__edvuaz = k;
      k = _unary__edvuaz + 1 | 0;
      var i = out[_unary__edvuaz];
      var r = w.n15(i);
      var inductionVariable = this.pb_1;
      var last = this.qb_1;
      if (inductionVariable < last)
        do {
          var j = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          if (!seen[j] && this.rb_1[j] === 0 && this.qd(j).hd_1 === c) {
            var ex = w.yd_1[j] - w.yd_1[i];
            var ey = w.zd_1[j] - w.zd_1[i];
            var ez = w.ae_1[j] - w.ae_1[i];
            var m = (r + w.n15(j)) * 0.68;
            if (ex * ex + ey * ey + ez * ez < m * m) {
              seen[j] = true;
              var _unary__edvuaz_0 = n;
              n = _unary__edvuaz_0 + 1 | 0;
              out[_unary__edvuaz_0] = j;
            }
          }
        }
         while (inductionVariable < last);
    }
    return n;
  };
  protoOf(Siege).er = function () {
    var s = StringBuilder_init_$Create$_0();
    var w = this.nb_1;
    // Inline function 'kotlin.intArrayOf' call
    var indexedObject = new Int32Array([this.tb_1, this.ub_1, this.zb_1, this.ac_1, this.bc_1, this.cc_1, this.jc_1, numberToInt(this.hc_1 * 30000), numberToInt(this.ic_1 * 30000), this.yb_1.r1_1]);
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var v = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      note$put(s, v);
    }
    var inductionVariable_0 = this.pb_1;
    var last_0 = this.qb_1;
    if (inductionVariable_0 < last_0)
      do {
        var i = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        if (this.rb_1[i] === 0) {
          var p = this.qd(i);
          note$put(s, i - this.pb_1 | 0);
          // Inline function 'kotlin.math.abs' call
          var x = w.yd_1[i] - p.md_1 / 100.0;
          var tmp = Math.abs(x);
          // Inline function 'kotlin.math.abs' call
          var x_0 = w.zd_1[i] - p.nd_1 / 100.0;
          var tmp_0 = tmp + Math.abs(x_0);
          // Inline function 'kotlin.math.abs' call
          var x_1 = w.ae_1[i] - p.od_1 / 100.0;
          var same = tmp_0 + Math.abs(x_1) < 0.02;
          note$put(s, same ? 0 : 1);
          if (!same) {
            // Inline function 'kotlin.doubleArrayOf' call
            var indexedObject_0 = new Float64Array([w.yd_1[i], w.zd_1[i], w.ae_1[i]]);
            var inductionVariable_1 = 0;
            var last_1 = indexedObject_0.length;
            while (inductionVariable_1 < last_1) {
              var v_0 = indexedObject_0[inductionVariable_1];
              inductionVariable_1 = inductionVariable_1 + 1 | 0;
              note$put(s, numberToInt(v_0 * 1000));
            }
            // Inline function 'kotlin.doubleArrayOf' call
            var indexedObject_1 = new Float64Array([w.be_1[i], w.ce_1[i], w.de_1[i], w.ee_1[i]]);
            var inductionVariable_2 = 0;
            var last_2 = indexedObject_1.length;
            while (inductionVariable_2 < last_2) {
              var v_1 = indexedObject_1[inductionVariable_2];
              inductionVariable_2 = inductionVariable_2 + 1 | 0;
              note$put(s, numberToInt(v_1 * 10000));
            }
          }
        }
      }
       while (inductionVariable_0 < last_0);
    return s.toString();
  };
  protoOf(Siege).xq = function (t) {
    // Inline function 'kotlin.collections.filter' call
    var tmp0 = split(t, charArrayOf([_Char___init__impl__6a9atx(46)]));
    // Inline function 'kotlin.collections.filterTo' call
    var destination = ArrayList_init_$Create$();
    var _iterator__ex2g4s = tmp0.f();
    while (_iterator__ex2g4s.g()) {
      var element = _iterator__ex2g4s.h();
      // Inline function 'kotlin.text.isNotEmpty' call
      if (charSequenceLength(element) > 0) {
        destination.e(element);
      }
    }
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(destination, 10));
    var _iterator__ex2g4s_0 = destination.f();
    while (_iterator__ex2g4s_0.g()) {
      var item = _iterator__ex2g4s_0.h();
      var tmp0_elvis_lhs = toIntOrNull_0(item, 36);
      var tmp;
      if (tmp0_elvis_lhs == null) {
        return false;
      } else {
        tmp = tmp0_elvis_lhs;
      }
      var tmp$ret$6 = tmp;
      destination_0.e(tmp$ret$6);
    }
    var a = destination_0;
    if (a.i() < 10)
      return false;
    var w = this.nb_1;
    var on = HashMap_init_$Create$();
    var k = {_v: 10};
    while (k._v < a.i()) {
      var i = a.n(k._v);
      if (!(0 <= i ? i <= (this.lb_1.qg_1.i() - 1 | 0) : false) || (k._v + 1 | 0) >= a.i())
        return false;
      if (a.n(k._v + 1 | 0) === 0) {
        // Inline function 'kotlin.collections.set' call
        var value = new Int32Array(0);
        on.i3(i, value);
        k._v = k._v + 2 | 0;
      } else {
        if ((k._v + 9 | 0) > a.i())
          return false;
        var tmp_0 = 0;
        var tmp_1 = new Int32Array(7);
        while (tmp_0 < 7) {
          var tmp_2 = tmp_0;
          tmp_1[tmp_2] = a.n((k._v + 2 | 0) + tmp_2 | 0);
          tmp_0 = tmp_0 + 1 | 0;
        }
        // Inline function 'kotlin.collections.set' call
        on.i3(i, tmp_1);
        k._v = k._v + 9 | 0;
      }
    }
    this.tb_1 = coerceIn_0(a.n(0), 0, 99);
    this.ub_1 = a.n(1);
    this.zb_1 = a.n(2);
    this.ac_1 = a.n(3);
    this.bc_1 = a.n(4);
    this.cc_1 = a.n(5);
    this.jc_1 = a.n(6);
    // Inline function 'kotlin.math.sqrt' call
    var x = imul(a.n(7), a.n(7)) + a.n(8) * a.n(8);
    var l = Math.sqrt(x);
    if (l < 1)
      return false;
    this.hc_1 = a.n(7) / l;
    this.ic_1 = a.n(8) / l;
    var tmp_3 = this;
    var tmp0_0 = get_entries_4();
    // Inline function 'kotlin.collections.getOrElse' call
    var index = a.n(9);
    var tmp_4;
    if (0 <= index ? index < tmp0_0.i() : false) {
      tmp_4 = tmp0_0.n(index);
    } else {
      tmp_4 = Shot_PLAIN_getInstance();
    }
    tmp_3.yb_1 = tmp_4;
    this.gc_1 = 0;
    var inductionVariable = this.pb_1;
    var last = this.qb_1;
    if (inductionVariable < last)
      do {
        var i_0 = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var q = on.o1(i_0 - this.pb_1 | 0);
        if (q == null) {
          this.rb_1[i_0] = 2;
          w.td_1[i_0] = false;
          if (this.qd(i_0).gd_1.equals(Mat_FRIEND_getInstance())) {
            this.dc_1 = true;
            this.wb_1 = 60;
          }
        } else {
          if (!this.qd(i_0).gd_1.equals(Mat_FRIEND_getInstance())) {
            this.gc_1 = this.gc_1 + 1 | 0;
          }
          // Inline function 'kotlin.collections.isNotEmpty' call
          // Inline function 'kotlin.collections.isEmpty' call
          if (!(q.length === 0)) {
            w.yd_1[i_0] = q[0] / 1000.0;
            w.zd_1[i_0] = q[1] / 1000.0;
            w.ae_1[i_0] = q[2] / 1000.0;
            w.q16(i_0, q[3] / 10000.0, q[4] / 10000.0, q[5] / 10000.0, q[6] / 10000.0);
          }
        }
      }
       while (inductionVariable < last);
    w.s16();
    keep_1(this);
    return true;
  };
  protoOf(Siege).dh = function () {
    var s = new Siege(this.lb_1, this.mb_1);
    s.nb_1.t16(this.nb_1);
    var tmp0 = this.rb_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination = s.rb_1;
    var endIndex = tmp0.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp = tmp0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp, destination, 0, 0, endIndex);
    s.tb_1 = this.tb_1;
    s.ub_1 = this.ub_1;
    s.vb_1 = this.vb_1;
    s.wb_1 = this.wb_1;
    s.xb_1 = this.xb_1;
    s.yb_1 = this.yb_1;
    s.zb_1 = this.zb_1;
    s.ac_1 = this.ac_1;
    s.bc_1 = this.bc_1;
    s.cc_1 = this.cc_1;
    s.dc_1 = this.dc_1;
    s.gc_1 = this.gc_1;
    s.hc_1 = this.hc_1;
    s.ic_1 = this.ic_1;
    s.jc_1 = this.jc_1;
    s.bd_1 = this.bd_1;
    var inductionVariable = 0;
    var last = this.kc_1.length - 1 | 0;
    if (inductionVariable <= last)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        var a = this.kc_1[i];
        var b = s.kc_1[i];
        b.t10_1 = a.t10_1;
        b.u10_1 = a.u10_1;
        b.v10_1 = a.v10_1;
        b.w10_1 = a.w10_1;
        b.x10_1 = a.x10_1;
        b.y10_1 = a.y10_1;
        b.z10_1 = a.z10_1;
        b.a11_1 = a.a11_1;
        b.b11_1 = a.b11_1;
        b.c11_1 = a.c11_1;
        b.d11_1 = a.d11_1;
      }
       while (inductionVariable <= last);
    var inductionVariable_0 = 0;
    var last_0 = this.lc_1.length - 1 | 0;
    if (inductionVariable_0 <= last_0)
      do {
        var i_0 = inductionVariable_0;
        inductionVariable_0 = inductionVariable_0 + 1 | 0;
        s.lc_1[i_0] = this.lc_1[i_0];
      }
       while (inductionVariable_0 <= last_0);
    var tmp0_0 = this.mc_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination_0 = s.mc_1;
    var endIndex_0 = tmp0_0.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_0 = tmp0_0;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_0, destination_0, 0, 0, endIndex_0);
    var tmp0_1 = this.nc_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination_1 = s.nc_1;
    var endIndex_1 = tmp0_1.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_1 = tmp0_1;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_1, destination_1, 0, 0, endIndex_1);
    var tmp0_2 = this.oc_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination_2 = s.oc_1;
    var endIndex_2 = tmp0_2.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_2 = tmp0_2;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_2, destination_2, 0, 0, endIndex_2);
    var tmp0_3 = this.pc_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination_3 = s.pc_1;
    var endIndex_3 = tmp0_3.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_3 = tmp0_3;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_3, destination_3, 0, 0, endIndex_3);
    var tmp0_4 = this.qc_1;
    // Inline function 'kotlin.collections.copyInto' call
    var destination_4 = s.qc_1;
    var endIndex_4 = tmp0_4.length;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp_4 = tmp0_4;
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    arrayCopy(tmp_4, destination_4, 0, 0, endIndex_4);
    keep_1(s);
    return s;
  };
  var static_init_called_10;
  function static_init_10() {
    if (static_init_called_10)
      return Unit_instance;
    static_init_called_10 = true;
    Rule_TOWER_instance = new Rule('TOWER', 0);
    Rule_COLOR_instance = new Rule('COLOR', 1);
    Rule_GUARD_instance = new Rule('GUARD', 2);
    Rule_SPIN_instance = new Rule('SPIN', 3);
  }
  var Rule_TOWER_instance;
  var Rule_COLOR_instance;
  var Rule_GUARD_instance;
  var Rule_SPIN_instance;
  function values_3() {
    static_init_10();
    return [Rule_TOWER_getInstance(), Rule_COLOR_getInstance(), Rule_GUARD_getInstance(), Rule_SPIN_getInstance()];
  }
  function get_entries_3() {
    static_init_10();
    if ($ENTRIES_3 == null)
      $ENTRIES_3 = enumEntries(values_3());
    return $ENTRIES_3;
  }
  var $ENTRIES_3;
  function Rule(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  var static_init_called_11;
  function static_init_11() {
    if (static_init_called_11)
      return Unit_instance;
    static_init_called_11 = true;
    Shot_PLAIN_instance = new Shot('PLAIN', 0);
    Shot_BOMB_instance = new Shot('BOMB', 1);
    Shot_GIANT_instance = new Shot('GIANT', 2);
    Shot_TRIPLE_instance = new Shot('TRIPLE', 3);
    Shot_RAINBOW_instance = new Shot('RAINBOW', 4);
  }
  var Shot_PLAIN_instance;
  var Shot_BOMB_instance;
  var Shot_GIANT_instance;
  var Shot_TRIPLE_instance;
  var Shot_RAINBOW_instance;
  function values_4() {
    static_init_11();
    return [Shot_PLAIN_getInstance(), Shot_BOMB_getInstance(), Shot_GIANT_getInstance(), Shot_TRIPLE_getInstance(), Shot_RAINBOW_getInstance()];
  }
  function get_entries_4() {
    static_init_11();
    if ($ENTRIES_4 == null)
      $ENTRIES_4 = enumEntries(values_4());
    return $ENTRIES_4;
  }
  var $ENTRIES_4;
  function Shot(name, ordinal) {
    Enum.call(this, name, ordinal);
  }
  function Cues(cap) {
    cap = cap === VOID ? 160 : cap;
    this.qp_1 = cap;
    this.rp_1 = 0;
    var tmp = this;
    var tmp_0 = 0;
    var tmp_1 = this.qp_1;
    // Inline function 'kotlin.arrayOfNulls' call
    var tmp_2 = Array(tmp_1);
    while (tmp_0 < tmp_1) {
      tmp_2[tmp_0] = Cue_NONE_getInstance();
      tmp_0 = tmp_0 + 1 | 0;
    }
    tmp.sp_1 = tmp_2;
    this.tp_1 = new Float32Array(this.qp_1);
    this.up_1 = new Float32Array(this.qp_1);
    this.vp_1 = new Float32Array(this.qp_1);
    this.wp_1 = new Int32Array(this.qp_1);
    this.xp_1 = new Int32Array(this.qp_1);
    this.yp_1 = new Float32Array(this.qp_1);
  }
  protoOf(Cues).v16 = function (k, px, py, pz, v, c, m) {
    if (this.rp_1 === this.qp_1)
      return Unit_instance;
    this.sp_1[this.rp_1] = k;
    this.tp_1[this.rp_1] = px;
    this.up_1[this.rp_1] = py;
    this.vp_1[this.rp_1] = pz;
    this.yp_1[this.rp_1] = v;
    this.wp_1[this.rp_1] = c;
    this.xp_1[this.rp_1] = m;
    this.rp_1 = this.rp_1 + 1 | 0;
  };
  protoOf(Cues).u16 = function (k, px, py, pz, v, c, m, $super) {
    v = v === VOID ? 0.0 : v;
    c = c === VOID ? -1 : c;
    m = m === VOID ? -1 : m;
    var tmp;
    if ($super === VOID) {
      this.v16(k, px, py, pz, v, c, m);
      tmp = Unit_instance;
    } else {
      tmp = $super.v16.call(this, k, px, py, pz, v, c, m);
    }
    return tmp;
  };
  protoOf(Cues).g14 = function (k) {
    var m = this.rp_1 - k | 0;
    var inductionVariable = 0;
    if (inductionVariable < m)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        this.sp_1[i] = this.sp_1[k + i | 0];
        this.tp_1[i] = this.tp_1[k + i | 0];
        this.up_1[i] = this.up_1[k + i | 0];
        this.vp_1[i] = this.vp_1[k + i | 0];
        this.wp_1[i] = this.wp_1[k + i | 0];
        this.xp_1[i] = this.xp_1[k + i | 0];
        this.yp_1[i] = this.yp_1[k + i | 0];
      }
       while (inductionVariable < m);
    var tmp = this;
    // Inline function 'kotlin.math.max' call
    tmp.rp_1 = Math.max(0, m);
  };
  function Cue_NONE_getInstance() {
    static_init_9();
    return Cue_NONE_instance;
  }
  function Cue_FIRE_getInstance() {
    static_init_9();
    return Cue_FIRE_instance;
  }
  function Cue_HIT_getInstance() {
    static_init_9();
    return Cue_HIT_instance;
  }
  function Cue_SHATTER_getInstance() {
    static_init_9();
    return Cue_SHATTER_instance;
  }
  function Cue_POP_getInstance() {
    static_init_9();
    return Cue_POP_instance;
  }
  function Cue_BOOM_getInstance() {
    static_init_9();
    return Cue_BOOM_instance;
  }
  function Cue_SPLASH_getInstance() {
    static_init_9();
    return Cue_SPLASH_instance;
  }
  function Cue_GONE_getInstance() {
    static_init_9();
    return Cue_GONE_instance;
  }
  function Cue_SCARED_getInstance() {
    static_init_9();
    return Cue_SCARED_instance;
  }
  function Cue_LOST_getInstance() {
    static_init_9();
    return Cue_LOST_instance;
  }
  function Cue_LOAD_getInstance() {
    static_init_9();
    return Cue_LOAD_instance;
  }
  function Cue_WIN_getInstance() {
    static_init_9();
    return Cue_WIN_instance;
  }
  function Cue_STUCK_getInstance() {
    static_init_9();
    return Cue_STUCK_instance;
  }
  function Cue_REFUSE_getInstance() {
    static_init_9();
    return Cue_REFUSE_instance;
  }
  function Cue_UNLOCK_getInstance() {
    static_init_9();
    return Cue_UNLOCK_instance;
  }
  function Cue_SWAP_getInstance() {
    static_init_9();
    return Cue_SWAP_instance;
  }
  function Cue_BONUS_getInstance() {
    static_init_9();
    return Cue_BONUS_instance;
  }
  function Rule_TOWER_getInstance() {
    static_init_10();
    return Rule_TOWER_instance;
  }
  function Rule_COLOR_getInstance() {
    static_init_10();
    return Rule_COLOR_instance;
  }
  function Rule_GUARD_getInstance() {
    static_init_10();
    return Rule_GUARD_instance;
  }
  function Rule_SPIN_getInstance() {
    static_init_10();
    return Rule_SPIN_instance;
  }
  function Shot_PLAIN_getInstance() {
    static_init_11();
    return Shot_PLAIN_instance;
  }
  function Shot_BOMB_getInstance() {
    static_init_11();
    return Shot_BOMB_instance;
  }
  function Shot_GIANT_getInstance() {
    static_init_11();
    return Shot_GIANT_instance;
  }
  function Shot_TRIPLE_getInstance() {
    static_init_11();
    return Shot_TRIPLE_instance;
  }
  function Shot_RAINBOW_getInstance() {
    static_init_11();
    return Shot_RAINBOW_instance;
  }
  function get_window() {
    _init_properties_Main_kt__xi25uv();
    return window_0;
  }
  var window_0;
  function get_document() {
    _init_properties_Main_kt__xi25uv();
    return document_0;
  }
  var document_0;
  function get_soft() {
    _init_properties_Main_kt__xi25uv();
    var tmp0 = soft$delegate;
    var tmp = KProperty0;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('soft', 0, tmp, _get_soft_$ref_aaybzk(), null);
    return tmp0.l1();
  }
  var soft$delegate;
  function get_feasts() {
    _init_properties_Main_kt__xi25uv();
    var tmp0 = feasts$delegate;
    var tmp = KProperty0;
    // Inline function 'kotlin.getValue' call
    getPropertyCallableRef('feasts', 0, tmp, _get_feasts_$ref_a1ndo6(), null);
    return tmp0.l1();
  }
  var feasts$delegate;
  function thing() {
    _init_properties_Main_kt__xi25uv();
    return {};
  }
  function density() {
    _init_properties_Main_kt__xi25uv();
    var tmp = get_window().devicePixelRatio;
    var tmp0 = numberToDouble(isNumber(tmp) ? tmp : THROW_CCE());
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp0_elvis_lhs = get_window().sharp;
    // Inline function 'kotlin.comparisons.minOf' call
    var b = tmp0_elvis_lhs == null ? 2.0 : tmp0_elvis_lhs;
    return Math.min(tmp0, b);
  }
  function Ease() {
    this.o17_1 = 0;
    this.p17_1 = 0.0;
  }
  protoOf(Ease).q17 = function (dt) {
    if (get_document().hidden == true || dt > 3) {
      this.o17_1 = 0;
      this.p17_1 = 0.0;
      return Unit_instance;
    }
    this.o17_1 = this.o17_1 + 1 | 0;
    this.p17_1 = this.p17_1 + dt;
    if (this.o17_1 < 90 && this.p17_1 < 3)
      return Unit_instance;
    var slow = this.p17_1 / this.o17_1;
    var d = density();
    this.o17_1 = 0;
    this.p17_1 = 0.0;
    var tmp;
    if (d > 1 && slow > 0.021) {
      // Inline function 'kotlin.comparisons.maxOf' call
      var b = d - 0.5;
      tmp = Math.max(1.0, b);
    } else if (d > 0.5 && slow > 0.034) {
      // Inline function 'kotlin.comparisons.maxOf' call
      var b_0 = d - 0.25;
      tmp = Math.max(0.5, b_0);
    } else {
      return Unit_instance;
    }
    var to = tmp;
    get_window().sharp = to;
    get_window().dispatchEvent(new Event('resize'));
  };
  var Ease_instance;
  function Ease_getInstance() {
    return Ease_instance;
  }
  function api(g) {
    _init_properties_Main_kt__xi25uv();
    var o = thing();
    var s = g.jj_1;
    o.home = api$lambda(g);
    o.play = api$lambda_0(g);
    o.retry = api$lambda_1(g);
    o.tool = api$lambda_2(g);
    o.dismiss = api$lambda_3(g);
    o.buy = api$lambda_4(g);
    o.buyMore = api$lambda_5(g);
    o.store = api$lambda_6(g);
    o.leave = api$lambda_7(g);
    o.calm = api$lambda_8(g);
    o.coins = api$lambda_9(g);
    o.openPrice = 100;
    o.unlock = api$lambda_10(g);
    o.unlockPack = api$lambda_11(g);
    o.after = api$lambda_12(s);
    o.pack = api$lambda_13(s, g);
    o.give = api$lambda_14(g);
    o.more = api$lambda_15(g);
    o.rescued = api$lambda_16(g);
    o.double = api$lambda_17(g);
    o.mend = api$lambda_18(s, g);
    o.area = api$lambda_19(g);
    o.over = api$lambda_20(g);
    o.nudge = api$lambda_21(g);
    o.fire = api$lambda_22(g);
    o.cancel = api$lambda_23(g);
    o.swap = api$lambda_24(g);
    o.still = api$lambda_25(g);
    o.total = api$lambda_26(g);
    o.hard = api$lambda_27(g);
    o.dress = api$lambda_28(s, g);
    o.flag = api$lambda_29(s);
    o.setFlag = api$lambda_30(s, g);
    o.read = api$lambda_31(s, g);
    o.stars = api$lambda_32(s);
    o.takeGift = api$lambda_33(s, g);
    o.played = api$lambda_34(s, g);
    o.where = api$lambda_35(g);
    return o;
  }
  function css(c) {
    _init_properties_Main_kt__xi25uv();
    return '#' + padStart(toString_2(c, 16), 6, _Char___init__impl__6a9atx(48));
  }
  function Kept(box) {
    this.r17_1 = box;
  }
  protoOf(Kept).rt = function (key) {
    // Inline function 'kotlin.js.unsafeCast' call
    return this.r17_1.get(key);
  };
  protoOf(Kept).st = function (key, value) {
    this.r17_1.set(key, value);
  };
  function main() {
    _init_properties_Main_kt__xi25uv();
    var canvas = get_document().getElementById('stage');
    var gl = canvas.getContext('webgl2', get_soft() ? {alpha: false, antialias: false} : {alpha: false, antialias: true, powerPreference: 'high-performance'});
    if (gl == null) {
      get_document().body.classList.add('nogl');
      return Unit_instance;
    }
    get_window().PORTAL.ready.then(main$lambda(canvas, gl));
  }
  function feastOf() {
    _init_properties_Main_kt__xi25uv();
    var tmp0_elvis_lhs = get_feasts();
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return null;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var tmp_0 = tmp;
    var tmp_1 = get_window().dayNumber();
    var tmp_2 = numberToInt(isNumber(tmp_1) ? tmp_1 : THROW_CCE());
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp$ret$0 = get_window().land();
    return tmp_0.oh(tmp_2, tmp$ret$0);
  }
  function load_0(canvas, gl) {
    _init_properties_Main_kt__xi25uv();
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp0_elvis_lhs = get_window().FEAST_TEST;
    var tmp;
    if (tmp0_elvis_lhs == null) {
      var tmp_0;
      try {
        tmp_0 = feastOf();
      } catch ($p) {
        var tmp_1;
        if ($p instanceof Error) {
          var _unused_var__etf5q3 = $p;
          tmp_1 = null;
        } else {
          throw $p;
        }
        tmp_0 = tmp_1;
      }
      tmp = tmp_0;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var feast = tmp;
    var files = HashMap_init_$Create$();
    var shown = (new Save(new Kept(get_window().PORTAL.box))).mq();
    var tmp_2;
    if (shown) {
      // Inline function 'kotlin.collections.map' call
      var this_0 = Companion_getInstance_18().n12(feast);
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
      var _iterator__ex2g4s = this_0.f();
      while (_iterator__ex2g4s.g()) {
        var item = _iterator__ex2g4s.h();
        var tmp$ret$3 = 'mesh/' + item + '.bin';
        destination.e(tmp$ret$3);
      }
      tmp_2 = destination;
    } else {
      tmp_2 = emptyList();
    }
    var extra = tmp_2;
    var late = toMutableSet(extra);
    // Inline function 'kotlin.collections.map' call
    var this_1 = get_entries_0();
    // Inline function 'kotlin.collections.mapTo' call
    var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
    var _iterator__ex2g4s_0 = this_1.f();
    while (_iterator__ex2g4s_0.g()) {
      var item_0 = _iterator__ex2g4s_0.h();
      var tmp$ret$6 = item_0.al_1 + '.bin';
      destination_0.e(tmp$ret$6);
    }
    var tmp_3 = destination_0;
    // Inline function 'kotlin.collections.map' call
    var this_2 = Companion_getInstance_18().y11_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
    var _iterator__ex2g4s_1 = this_2.f();
    while (_iterator__ex2g4s_1.g()) {
      var item_1 = _iterator__ex2g4s_1.h();
      var tmp$ret$9 = 'mesh/' + item_1 + '.bin';
      destination_1.e(tmp$ret$9);
    }
    var names = plus(plus(tmp_3, destination_1), extra);
    var waiting = {_v: names.i() + 1 | 0};
    var bare = {_v: !shown};
    var sheet = new Image();
    var all = waiting._v;
    load$picture(waiting, all, canvas, gl, files, sheet, feast, bare, late, sheet, 'glyphs.png', 5);
    var _iterator__ex2g4s_2 = names.f();
    while (_iterator__ex2g4s_2.g()) {
      var n = _iterator__ex2g4s_2.h();
      load$pull(files, extra, late, waiting, all, canvas, gl, sheet, feast, bare, n, extra.h1(n) ? 1 : 5);
    }
  }
  function run(canvas, gl, files, sheet, feast, bare) {
    _init_properties_Main_kt__xi25uv();
    var game = {_v: null};
    var host = new run$host$1();
    var gpu = new WebGpu(gl, sheet);
    var tmp = new Kept(get_window().PORTAL.box);
    game._v = new Game(tmp, run$lambda(files), gpu, host);
    var tmp_0;
    if (game._v == null) {
      throwUninitializedPropertyAccessException('game');
    } else {
      tmp_0 = game._v;
    }
    tmp_0.kj_1.p12();
    if (!bare) {
      var tmp_1;
      if (game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_1 = game._v;
      }
      tmp_1.pq(feast);
    }
    if (get_soft())
      get_window().sharp = 0.5;
    var tmp_2;
    if (game._v == null) {
      throwUninitializedPropertyAccessException('game');
    } else {
      tmp_2 = game._v;
    }
    var tmp_3 = tmp_2.kj_1;
    tmp_3.ep_1 = run$lambda_0;
    var tmp_4;
    if (game._v == null) {
      throwUninitializedPropertyAccessException('game');
    } else {
      tmp_4 = game._v;
    }
    get_window().bdj = api(tmp_4);
    get_window().size = run$lambda_1(canvas, game);
    get_window().shoot = run$lambda_2(game);
    get_window().lift = run$lambda_3(game);
    get_window().shot = run$lambda_4(game, canvas);
    get_window().studio = run$lambda_5(canvas, game);
    get_window().free = run$lambda_6(game);
    var busy = {_v: false};
    get_window().feast = run$wear$ref(busy, files, game);
    if (get_window().FEAST_TEST == null) {
      get_document().addEventListener('visibilitychange', run$lambda_7(busy, game, files));
      get_window().setInterval(run$lambda_8(busy, game, files), 60000);
    }
    get_window().lens = run$lambda_9(canvas, game);
    get_window().putMesh = run$lambda_10(files);
    run$fit(canvas, game);
    get_window().addEventListener('resize', run$lambda_11(canvas, game));
    var id = {_v: null};
    canvas.onpointerdown = run$lambda_12(id, game, canvas);
    canvas.onpointermove = run$lambda_13(id, game, canvas);
    canvas.onpointerup = run$lambda_14(id, game, canvas);
    canvas.onpointercancel = run$lambda_15(id, game);
    var q = new URLSearchParams(location.search);
    // Inline function 'kotlin.js.unsafeCast' call
    var m = q.get('mode');
    if (!(m == null) && get_window().ui == null) {
      var tmp_5;
      if (game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_5 = game._v;
      }
      var tmp_6 = tmp_5;
      // Inline function 'kotlin.text.uppercase' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$1 = m.toUpperCase();
      var tmp_7 = valueOf_0(tmp$ret$1);
      // Inline function 'kotlin.js.unsafeCast' call
      var tmp0_safe_receiver = q.get('level');
      var tmp1_elvis_lhs = tmp0_safe_receiver == null ? null : toInt(tmp0_safe_receiver);
      tmp_6.br(tmp_7, tmp1_elvis_lhs == null ? 1 : tmp1_elvis_lhs);
    } else if (get_window().ui != null)
      get_window().ui.start();
    else {
      var tmp_8;
      if (game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_8 = game._v;
      }
      tmp_8.yq();
    }
    if (bare) {
      run$wear(busy, files, game, feast);
    }
    var tmp_9;
    if (game._v == null) {
      throwUninitializedPropertyAccessException('game');
    } else {
      tmp_9 = game._v;
    }
    var tmp_10 = tmp_9;
    // Inline function 'kotlin.js.unsafeCast' call
    tmp_10.nk_1 = !(q.get('auto') == null);
    var tmp_11;
    if (game._v == null) {
      throwUninitializedPropertyAccessException('game');
    } else {
      tmp_11 = game._v;
    }
    get_window().game = tmp_11;
    get_window().step = run$lambda_16(game);
    var last = {_v: 0.0};
    get_window().play = run$lambda_17(game);
    get_window().auto = run$lambda_18(game);
    get_window().blind = run$lambda_19(game);
    get_window().brisk = run$lambda_20(game);
    get_window().requestAnimationFrame(run$loop$ref(last, game));
  }
  function soft$delegate$lambda() {
    _init_properties_Main_kt__xi25uv();
    // Inline function 'kotlin.js.unsafeCast' call
    return function () {
      try {
        var g = document.createElement('canvas').getContext('webgl2'), x = g.getExtension('WEBGL_debug_renderer_info'), n = String(g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER));
        var l = g.getExtension('WEBGL_lose_context');
        if (l)
          l.loseContext();
        return /swiftshader|llvmpipe|softpipe|software|basic render/i.test(n);
      } catch (e) {
        return false;
      }
    }();
  }
  function _get_soft_$ref_aaybzk() {
    return constructCallableReference(function () {
      return get_soft();
    }, 0, 0, 1);
  }
  function feasts$delegate$lambda() {
    _init_properties_Main_kt__xi25uv();
    // Inline function 'kotlin.js.unsafeCast' call
    var tmp0_safe_receiver = get_window().FEASTS;
    var tmp;
    if (tmp0_safe_receiver == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      tmp = new Festivals(tmp0_safe_receiver);
    }
    return tmp;
  }
  function _get_feasts_$ref_a1ndo6() {
    return constructCallableReference(function () {
      return get_feasts();
    }, 0, 0, 2);
  }
  function api$m(x) {
    // Inline function 'kotlin.text.uppercase' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = x.toUpperCase();
    return valueOf_0(tmp$ret$0);
  }
  function api$gift(x) {
    var tmp;
    if (x == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      var t = thing();
      t.coins = x.ot_1;
      var tmp0_safe_receiver = x.pt_1;
      t.tool = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.q1_1;
      t.count = x.qt_1;
      tmp = t;
    }
    return tmp;
  }
  function api$day(d) {
    var tmp;
    if (d == null) {
      tmp = null;
    } else {
      // Inline function 'kotlin.let' call
      var t = thing();
      t.days = d.nu_1;
      t.used = d.ou_1;
      t.ticket = d.pu_1;
      t.prize = api$gift(d.qu_1);
      tmp = t;
    }
    return tmp;
  }
  function api$lambda($g) {
    return function (x) {
      var tmp;
      if (x == null) {
        $g.yq();
        tmp = Unit_instance;
      } else {
        $g.rq(api$m(x));
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function api$lambda_0($g) {
    return function (x, n) {
      var v = $g.vq();
      var tmp;
      var tmp_0;
      if (equals(v == null ? null : v.xa_1, api$m(x))) {
        tmp_0 = v.ya_1 === n;
      } else {
        tmp_0 = false;
      }
      if (tmp_0) {
        tmp = $g.ar();
      } else {
        $g.br(api$m(x), n);
        tmp = Unit_instance;
      }
      return tmp;
    };
  }
  function api$lambda_1($g) {
    return function () {
      $g.dr();
      return Unit_instance;
    };
  }
  function api$lambda_2($g) {
    return function (t) {
      $g.rr(valueOf(t));
      return Unit_instance;
    };
  }
  function api$lambda_3($g) {
    return function () {
      $g.qr();
      return Unit_instance;
    };
  }
  function api$lambda_4($g) {
    return function (t) {
      return $g.wr(valueOf(t));
    };
  }
  function api$lambda_5($g) {
    return function () {
      return $g.vr();
    };
  }
  function api$lambda_6($g) {
    return function () {
      $g.op();
      return Unit_instance;
    };
  }
  function api$lambda_7($g) {
    return function () {
      $g.sq();
      return Unit_instance;
    };
  }
  function api$lambda_8($g) {
    return function () {
      $g.gr();
      return Unit_instance;
    };
  }
  function api$lambda_9($g) {
    return function (n) {
      $g.ds(n);
      return Unit_instance;
    };
  }
  function api$lambda_10($g) {
    return function (x, n, price) {
      return $g.es(api$m(x), n, price);
    };
  }
  function api$lambda_11($g) {
    return function (x, n) {
      return $g.hs(api$m(x), n);
    };
  }
  function api$lambda_12($s) {
    return function (x, n) {
      return $s.wt(api$m(x), n);
    };
  }
  function api$lambda_13($s, $g) {
    return function (x, n) {
      var tmp0_safe_receiver = $s.is(api$m(x), n, $g.bl(api$m(x)));
      var tmp;
      if (tmp0_safe_receiver == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.let' call
        var t = thing();
        t.from = tmp0_safe_receiver.js_1;
        t.to = tmp0_safe_receiver.ks_1;
        t.price = tmp0_safe_receiver.ls_1;
        tmp = t;
      }
      return tmp;
    };
  }
  function api$lambda_14($g) {
    return function (t) {
      $g.bs(valueOf(t));
      return Unit_instance;
    };
  }
  function api$lambda_15($g) {
    return function () {
      $g.tr();
      return Unit_instance;
    };
  }
  function api$lambda_16($g) {
    return function () {
      $g.fr();
      return Unit_instance;
    };
  }
  function api$lambda_17($g) {
    return function () {
      $g.cs();
      return Unit_instance;
    };
  }
  function api$lambda_18($s, $g) {
    return function (today) {
      var r = api$day($s.mu(today));
      $g.pp();
      return r;
    };
  }
  function api$lambda_19($g) {
    return function (l, t, r, b) {
      var d = density();
      $g.kj_1.d14(l * d, t * d, r * d, b * d);
      return Unit_instance;
    };
  }
  function api$lambda_20($g) {
    return function (x, y) {
      var d = density();
      return $g.pr(x * d, y * d);
    };
  }
  function api$lambda_21($g) {
    return function (x, y) {
      $g.lr(x, y);
      return Unit_instance;
    };
  }
  function api$lambda_22($g) {
    return function () {
      $g.or();
      return Unit_instance;
    };
  }
  function api$lambda_23($g) {
    return function () {
      $g.bq();
      return Unit_instance;
    };
  }
  function api$lambda_24($g) {
    return function () {
      return $g.bh();
    };
  }
  function api$lambda_25($g) {
    return function (on) {
      $g.kj_1.am_1 = on;
      return Unit_instance;
    };
  }
  function api$lambda_26($g) {
    return function (x) {
      return $g.bl(api$m(x));
    };
  }
  function api$lambda_27($g) {
    return function (x) {
      var k = api$m(x);
      var tmp = 0;
      var tmp_0 = $g.bl(k);
      // Inline function 'kotlin.arrayOfNulls' call
      var tmp_1 = Array(tmp_0);
      while (tmp < tmp_0) {
        var tmp_2 = tmp;
        tmp_1[tmp_2] = $g.eq(k, tmp_2 + 1 | 0);
        tmp = tmp + 1 | 0;
      }
      return tmp_1;
    };
  }
  function api$lambda_28($s, $g) {
    return function (scenery) {
      $s.oq(scenery);
      $g.il();
      return Unit_instance;
    };
  }
  function api$lambda_29($s) {
    return function (k, d) {
      return $s.lq(k, d);
    };
  }
  function api$lambda_30($s, $g) {
    return function (k, x) {
      $s.bu(k, false, x);
      $g.il();
      return Unit_instance;
    };
  }
  function api$lambda_31($s, $g) {
    return function (today) {
      var t = thing();
      t.coins = $s.fq();
      // Inline function 'kotlin.collections.map' call
      var this_0 = get_entries_0();
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
      var _iterator__ex2g4s = this_0.f();
      while (_iterator__ex2g4s.g()) {
        var item = _iterator__ex2g4s.h();
        var tmp$ret$2 = $s.tt(item);
        destination.e(tmp$ret$2);
      }
      // Inline function 'kotlin.collections.toTypedArray' call
      t.open = copyToArray(destination);
      // Inline function 'kotlin.collections.map' call
      var this_1 = get_entries_0();
      // Inline function 'kotlin.collections.mapTo' call
      var destination_0 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_1, 10));
      var _iterator__ex2g4s_0 = this_1.f();
      while (_iterator__ex2g4s_0.g()) {
        var item_0 = _iterator__ex2g4s_0.h();
        var tmp$ret$6 = $s.uq(item_0);
        destination_0.e(tmp$ret$6);
      }
      // Inline function 'kotlin.collections.toTypedArray' call
      t.front = copyToArray(destination_0);
      // Inline function 'kotlin.collections.map' call
      var this_2 = get_entries_0();
      // Inline function 'kotlin.collections.mapTo' call
      var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_2, 10));
      var _iterator__ex2g4s_1 = this_2.f();
      while (_iterator__ex2g4s_1.g()) {
        var item_1 = _iterator__ex2g4s_1.h();
        var tmp$ret$10 = $s.ut(item_1);
        destination_1.e(tmp$ret$10);
      }
      // Inline function 'kotlin.collections.toTypedArray' call
      t.more = copyToArray(destination_1);
      // Inline function 'kotlin.collections.map' call
      var this_3 = get_entries_0();
      // Inline function 'kotlin.collections.mapTo' call
      var destination_2 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_3, 10));
      var _iterator__ex2g4s_2 = this_3.f();
      while (_iterator__ex2g4s_2.g()) {
        var item_2 = _iterator__ex2g4s_2.h();
        var tmp$ret$14 = $s.xt(item_2);
        destination_2.e(tmp$ret$14);
      }
      // Inline function 'kotlin.collections.toTypedArray' call
      t.sums = copyToArray(destination_2);
      t.last = $s.zq().al_1;
      var tmp0_safe_receiver = $g.vq();
      var tmp;
      if (tmp0_safe_receiver == null) {
        tmp = null;
      } else {
        // Inline function 'kotlin.let' call
        var r = thing();
        r.mode = tmp0_safe_receiver.xa_1.al_1;
        r.number = tmp0_safe_receiver.ya_1;
        tmp = r;
      }
      t.run = tmp;
      t.wins = $s.yt();
      t.scenery = $s.au();
      t.feast = $g.mj_1;
      var tmp1_safe_receiver = Companion_instance_13.ph($g.mj_1, $s.mq());
      var tmp_0;
      if (tmp1_safe_receiver == null) {
        tmp_0 = null;
      } else {
        // Inline function 'kotlin.let' call
        var f = thing();
        f.art = tmp1_safe_receiver.cj_1;
        f.face = css(tmp1_safe_receiver.dj_1);
        f.lip = css(tmp1_safe_receiver.ej_1);
        f.hello = tmp1_safe_receiver.fj_1;
        // Inline function 'kotlin.collections.map' call
        var this_4 = tmp1_safe_receiver.gj_1;
        // Inline function 'kotlin.collections.mapTo' call
        var destination_3 = ArrayList_init_$Create$_0(this_4.length);
        var inductionVariable = 0;
        var last = this_4.length;
        while (inductionVariable < last) {
          var item_3 = this_4[inductionVariable];
          inductionVariable = inductionVariable + 1 | 0;
          var tmp$ret$22 = css(item_3);
          destination_3.e(tmp$ret$22);
        }
        // Inline function 'kotlin.collections.toTypedArray' call
        f.paper = copyToArray(destination_3);
        tmp_0 = f;
      }
      t.fest = tmp_0;
      t.stats = 0;
      var n = $s.ju(today);
      t.streak = n;
      t.done = $s.iu(today);
      t.tickets = $s.gu();
      t.goal = nextMilestone(n);
      t.goalPrize = api$gift(milestone(nextMilestone(n)));
      t.lost = $s.ku(today);
      t.giftReady = $s.eu(today);
      t.giftDay = $s.eu(today) ? $s.cu() : $s.du();
      // Inline function 'kotlin.collections.map' call
      var this_5 = get_GIFTS();
      // Inline function 'kotlin.collections.mapTo' call
      var destination_4 = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_5, 10));
      var _iterator__ex2g4s_3 = this_5.f();
      while (_iterator__ex2g4s_3.g()) {
        var item_4 = _iterator__ex2g4s_3.h();
        var tmp$ret$26 = api$gift(item_4);
        destination_4.e(tmp$ret$26);
      }
      // Inline function 'kotlin.collections.toTypedArray' call
      t.gifts = copyToArray(destination_4);
      return t;
    };
  }
  function api$lambda_32($s) {
    return function (x, n) {
      return $s.vt(api$m(x), n);
    };
  }
  function api$lambda_33($s, $g) {
    return function (today, times) {
      var r = api$gift($s.fu(today, times));
      $g.pp();
      return r;
    };
  }
  function api$lambda_34($s, $g) {
    return function (today) {
      var r = api$day($s.lu(today));
      var tmp;
      if (r != null) {
        $g.pp();
        tmp = Unit_instance;
      }
      return r;
    };
  }
  function api$lambda_35($g) {
    return function (x, y, z) {
      var d = density();
      var p = $g.kj_1.mr(x, y, z);
      // Inline function 'kotlin.arrayOf' call
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.js.asDynamic' call
      return [p[0] / d, p[1] / d];
    };
  }
  function main$lambda($canvas, $gl) {
    return function () {
      load_0($canvas, $gl);
      return Unit_instance;
    };
  }
  function load$ready$lambda($late, $bare, $waiting, $all, $canvas, $gl, $files, $sheet, $feast) {
    return function () {
      var n = $late.i();
      var tmp;
      if (n > 0) {
        $bare._v = true;
        $late.o2();
        // Inline function 'kotlin.repeat' call
        var inductionVariable = 0;
        if (inductionVariable < n)
          do {
            var index = inductionVariable;
            inductionVariable = inductionVariable + 1 | 0;
            load$ready($waiting, $all, $canvas, $gl, $files, $sheet, $feast, $bare, $late);
          }
           while (inductionVariable < n);
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function load$picture$lambda($waiting, $all, $canvas, $gl, $files, $sheet, $feast, $bare, $late) {
    return function () {
      load$ready($waiting, $all, $canvas, $gl, $files, $sheet, $feast, $bare, $late);
      return Unit_instance;
    };
  }
  function load$picture$lambda$lambda($i, $n, $tries, $waiting, $all, $canvas, $gl, $files, $sheet, $feast, $bare, $late) {
    return function () {
      load$picture($waiting, $all, $canvas, $gl, $files, $sheet, $feast, $bare, $late, $i, $n, $tries - 1 | 0);
      return Unit_instance;
    };
  }
  function load$picture$lambda_0($tries, $i, $n, $waiting, $all, $canvas, $gl, $files, $sheet, $feast, $bare, $late) {
    return function () {
      var tmp;
      if ($tries > 0) {
        get_window().setTimeout(load$picture$lambda$lambda($i, $n, $tries, $waiting, $all, $canvas, $gl, $files, $sheet, $feast, $bare, $late), 1500);
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function load$pull$lambda($n) {
    return function (r) {
      var tmp;
      if (r.ok != true) {
        throw IllegalStateException_init_$Create$_0($n);
      }
      return r.arrayBuffer();
    };
  }
  function load$pull$lambda_0($files, $n, $extra, $late, $waiting, $all, $canvas, $gl, $sheet, $feast, $bare) {
    return function (b) {
      var tmp0 = $files;
      var tmp2 = $n;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.collections.set' call
      var value = new Int8Array(b);
      tmp0.i3(tmp2, value);
      var tmp;
      if (!$extra.h1($n) || $late.l2($n)) {
        load$ready($waiting, $all, $canvas, $gl, $files, $sheet, $feast, $bare, $late);
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function load$pull$lambda$lambda($n, $tries, $files, $extra, $late, $waiting, $all, $canvas, $gl, $sheet, $feast, $bare) {
    return function () {
      load$pull($files, $extra, $late, $waiting, $all, $canvas, $gl, $sheet, $feast, $bare, $n, $tries - 1 | 0);
      return Unit_instance;
    };
  }
  function load$pull$lambda_1($tries, $late, $n, $bare, $waiting, $all, $canvas, $gl, $files, $sheet, $feast, $extra) {
    return function (_unused_var__etf5q3) {
      if ($tries > 0) {
        get_window().setTimeout(load$pull$lambda$lambda($n, $tries, $files, $extra, $late, $waiting, $all, $canvas, $gl, $sheet, $feast, $bare), 1500);
      } else if ($late.l2($n)) {
        $bare._v = true;
        load$ready($waiting, $all, $canvas, $gl, $files, $sheet, $feast, $bare, $late);
      }
      return Unit_instance;
    };
  }
  function load$ready(waiting, all, $canvas, $gl, files, sheet, feast, bare, late) {
    waiting._v = waiting._v - 1 | 0;
    if (get_window().ui != null) {
      get_window().ui.progress((all - waiting._v | 0) / all);
    }
    if (waiting._v === 0) {
      run($canvas, $gl, files, sheet, feast, bare._v);
    } else {
      var tmp;
      // Inline function 'kotlin.collections.isNotEmpty' call
      if (!late.p()) {
        tmp = waiting._v === late.i();
      } else {
        tmp = false;
      }
      if (tmp) {
        get_window().setTimeout(load$ready$lambda(late, bare, waiting, all, $canvas, $gl, files, sheet, feast), 2000);
      }
    }
  }
  function load$picture(waiting, all, $canvas, $gl, files, sheet, feast, bare, late, i, n, tries) {
    i.onload = load$picture$lambda(waiting, all, $canvas, $gl, files, sheet, feast, bare, late);
    i.onerror = load$picture$lambda_0(tries, i, n, waiting, all, $canvas, $gl, files, sheet, feast, bare, late);
    i.src = n;
  }
  function load$pull(files, extra, late, waiting, all, $canvas, $gl, sheet, feast, bare, n, tries) {
    get_window().fetch(n).then(load$pull$lambda(n)).then(load$pull$lambda_0(files, n, extra, late, waiting, all, $canvas, $gl, sheet, feast, bare)).catch(load$pull$lambda_1(tries, late, n, bare, waiting, all, $canvas, $gl, files, sheet, feast, extra));
  }
  function run$wear$lambda($n) {
    return function (r) {
      var tmp;
      if (r.ok != true) {
        throw IllegalStateException_init_$Create$_0($n);
      }
      return r.arrayBuffer();
    };
  }
  function run$wear$lambda_0($files, $n) {
    return function (b) {
      var tmp0 = $files;
      var tmp2 = $n;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.collections.set' call
      var value = new Int8Array(b);
      tmp0.i3(tmp2, value);
      return Unit_instance;
    };
  }
  function run$wear$lambda_1($busy, $game, $id) {
    return function () {
      $busy._v = false;
      var tmp;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp = $game._v;
      }
      tmp.pq($id);
      var tmp_0;
      if (get_window().ui != null) {
        get_window().ui.again();
        tmp_0 = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function run$wear$lambda_2($busy) {
    return function (_unused_var__etf5q3) {
      $busy._v = false;
      return Unit_instance;
    };
  }
  function run$loop$ref($last, $game) {
    return constructCallableReference(function (p0) {
      run$loop($last, $game, p0);
      return Unit_instance;
    }, 1, 0, 3, 'loop', [$last, $game]);
  }
  function run$o$work$lambda($done, $job) {
    return function () {
      $done($job());
      return Unit_instance;
    };
  }
  function run$host$1() {
  }
  protoOf(run$host$1).ns = function (h) {
    get_window().hud = h.toString();
    var o = thing();
    o.phase = h.os_1.q1_1;
    o.mode = h.ps_1.al_1;
    o.number = h.qs_1;
    o.hard = h.rs_1;
    o.coins = h.ss_1;
    // Inline function 'kotlin.collections.map' call
    var this_0 = h.ts_1;
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.f();
    while (_iterator__ex2g4s.g()) {
      var item = _iterator__ex2g4s.h();
      var t = thing();
      t.id = item.xa_1.q1_1;
      t.n = item.ya_1;
      t.price = item.xa_1.zr_1;
      destination.e(t);
    }
    // Inline function 'kotlin.collections.toTypedArray' call
    o.tools = copyToArray(destination);
    o.done = h.us_1;
    o.total = h.vs_1;
    o.balls = h.ws_1;
    var tmp0_safe_receiver = h.xs_1;
    o.active = tmp0_safe_receiver == null ? null : tmp0_safe_receiver.q1_1;
    o.activeLeft = h.ys_1;
    var tmp1_safe_receiver = h.zs_1;
    o.offer = tmp1_safe_receiver == null ? null : tmp1_safe_receiver.q1_1;
    var tmp2_safe_receiver = h.zs_1;
    o.offerPrice = tmp2_safe_receiver == null ? null : tmp2_safe_receiver.zr_1;
    o.canUndo = h.at_1;
    o.canSwap = h.bt_1;
    o.stars = h.ct_1;
    o.reward = h.dt_1;
    o.spare = h.et_1;
    o.doubled = h.ft_1;
    o.note = h.gt_1.q1_1;
    o.noteValue = h.ht_1;
    o.noteId = h.it_1;
    o.coach = h.jt_1;
    o.fallen = h.kt_1;
    o.canMore = h.lt_1;
    o.morePrice = h.mt_1;
    o.rescued = h.nt_1;
    if (get_window().ui != null) {
      get_window().ui.hud(o);
    }
  };
  protoOf(run$host$1).zp = function (kind, mat, value) {
    if (get_window().ui != null) {
      get_window().ui.cue(kind.q1_1, value, mat < 0 ? null : Companion_getInstance_19().jy_1[mat].q1_1);
    }
  };
  protoOf(run$host$1).dq = function (job, done) {
    get_window().setTimeout(run$o$work$lambda(done, job), 0);
  };
  function run$lambda($files) {
    return function (it) {
      return getValue($files, it);
    };
  }
  function run$lambda_0(it) {
    _init_properties_Main_kt__xi25uv();
    get_window().pace = it;
    return Unit_instance;
  }
  function run$lambda_1($canvas, $game) {
    return function (w, h, z) {
      $canvas.width = w;
      $canvas.height = h;
      var tmp;
      if (z == null) {
        // Inline function 'kotlin.arrayOf' call
        // Inline function 'kotlin.js.unsafeCast' call
        // Inline function 'kotlin.js.asDynamic' call
        tmp = [0.02, 0.09, 0.98, 0.86];
      } else {
        tmp = z;
      }
      var a = tmp;
      var tmp_0;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_0 = $game._v;
      }
      tmp_0.kj_1.d14(a[0] * w, a[1] * h, a[2] * w, a[3] * h);
      var tmp_1;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_1 = $game._v;
      }
      tmp_1.kj_1.c14(w, h);
      return Unit_instance;
    };
  }
  function run$lambda_2($game) {
    return function (x, y, z) {
      var tmp;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp = $game._v;
      }
      var p = tmp.kj_1.mr(x, y, z);
      var tmp_0;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_0 = $game._v;
      }
      tmp_0.hr(p[0], p[1]);
      return Unit_instance;
    };
  }
  function run$lambda_3($game) {
    return function () {
      var tmp;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp = $game._v;
      }
      tmp.kr();
      return Unit_instance;
    };
  }
  function run$lambda_4($game, $canvas) {
    return function (name) {
      var tmp;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp = $game._v;
      }
      tmp.kj_1.e14(0.0);
      return new Promise(function (d) {
        $canvas.toBlob(function (b) {
          fetch('/shot/' + name, {method: 'POST', body: b}).then(function () {
            d(name);
          });
        });
      });
    };
  }
  function invoke$f(v, d) {
    d = d === VOID ? 0.0 : d;
    // Inline function 'kotlin.js.unsafeCast' call
    return v == null ? d : v;
  }
  function run$lambda_5($canvas, $game) {
    return function (name, w, h, spec, back) {
      $canvas.width = w;
      $canvas.height = h;
      var tmp;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp = $game._v;
      }
      tmp.kj_1.c14(w, h);
      var tmp_0;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_0 = $game._v;
      }
      var tmp_1 = tmp_0.kj_1;
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.collections.map' call
      var this_0 = spec.items;
      // Inline function 'kotlin.collections.mapTo' call
      var destination = ArrayList_init_$Create$_0(this_0.length);
      var inductionVariable = 0;
      var last = this_0.length;
      while (inductionVariable < last) {
        var item = this_0[inductionVariable];
        inductionVariable = inductionVariable + 1 | 0;
        var tmp$ret$3 = new Thing(item.mesh, invoke$f(item.x), invoke$f(item.y), invoke$f(item.z), invoke$f(item.yaw), invoke$f(item.s, 1.0), invoke$f(item.pitch), invoke$f(item.roll), numberToInt(invoke$f(item.c, -1.0)));
        destination.e(tmp$ret$3);
      }
      tmp_1.h14(destination, invoke$f(spec.at[0]), invoke$f(spec.at[1]), invoke$f(spec.d, 8.0), invoke$f(spec.tilt, 14.0), invoke$f(spec.around), back);
      var tmp_2;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_2 = $game._v;
      }
      tmp_2.kj_1.e14(0.0);
      return new Promise(function (d) {
        $canvas.toBlob(function (b) {
          fetch('/shot/' + name, {method: 'POST', body: b}).then(function () {
            d(name);
          });
        });
      });
    };
  }
  function run$lambda_6($game) {
    return function () {
      var tmp;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp = $game._v;
      }
      tmp.kj_1.xz();
      return Unit_instance;
    };
  }
  function run$wear(busy, $files, game, id) {
    busy._v = true;
    // Inline function 'kotlin.collections.map' call
    var this_0 = Companion_getInstance_18().n12(id);
    // Inline function 'kotlin.collections.mapTo' call
    var destination = ArrayList_init_$Create$_0(collectionSizeOrDefault(this_0, 10));
    var _iterator__ex2g4s = this_0.f();
    while (_iterator__ex2g4s.g()) {
      var item = _iterator__ex2g4s.h();
      var tmp$ret$2 = 'mesh/' + item + '.bin';
      destination.e(tmp$ret$2);
    }
    // Inline function 'kotlin.collections.filter' call
    // Inline function 'kotlin.collections.filterTo' call
    var destination_0 = ArrayList_init_$Create$();
    var _iterator__ex2g4s_0 = destination.f();
    while (_iterator__ex2g4s_0.g()) {
      var element = _iterator__ex2g4s_0.h();
      // Inline function 'kotlin.collections.contains' call
      // Inline function 'kotlin.collections.containsKey' call
      if (!(isInterface($files, KtMap) ? $files : THROW_CCE()).m1(element)) {
        destination_0.e(element);
      }
    }
    var need = destination_0;
    // Inline function 'kotlin.collections.map' call
    // Inline function 'kotlin.collections.mapTo' call
    var destination_1 = ArrayList_init_$Create$_0(collectionSizeOrDefault(need, 10));
    var _iterator__ex2g4s_1 = need.f();
    while (_iterator__ex2g4s_1.g()) {
      var item_0 = _iterator__ex2g4s_1.h();
      var tmp$ret$10 = get_window().fetch(item_0).then(run$wear$lambda(item_0)).then(run$wear$lambda_0($files, item_0));
      destination_1.e(tmp$ret$10);
    }
    // Inline function 'kotlin.collections.toTypedArray' call
    var tmp$ret$11 = copyToArray(destination_1);
    get_window().Promise.all(tmp$ret$11).then(run$wear$lambda_1(busy, game, id)).catch(run$wear$lambda_2(busy));
  }
  function run$wear$ref($busy, $files, $game) {
    return constructCallableReference(function (p0) {
      run$wear($busy, $files, $game, p0);
      return Unit_instance;
    }, 1, 0, 4, 'wear', [$busy, $files, $game]);
  }
  function run$look(busy, game, $files) {
    if (get_document().hidden != true && !busy._v)
      try {
        // Inline function 'kotlin.let' call
        var it = feastOf();
        var tmp;
        if (game._v == null) {
          throwUninitializedPropertyAccessException('game');
        } else {
          tmp = game._v;
        }
        if (!(it == tmp.lj_1)) {
          run$wear(busy, $files, game, it);
        }
      } catch ($p) {
        if ($p instanceof Error) {
          var _unused_var__etf5q3 = $p;
        } else {
          throw $p;
        }
      }
  }
  function run$lambda_7($busy, $game, $files) {
    return function () {
      run$look($busy, $game, $files);
      return Unit_instance;
    };
  }
  function run$lambda_8($busy, $game, $files) {
    return function () {
      run$look($busy, $game, $files);
      return Unit_instance;
    };
  }
  function run$lambda_9($canvas, $game) {
    return function (w, h, x, y, d, a, around, fov) {
      $canvas.width = w;
      $canvas.height = h;
      var tmp;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp = $game._v;
      }
      tmp.kj_1.c14(w, h);
      var tmp_0;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_0 = $game._v;
      }
      tmp_0.kj_1.i14(x, y, d, a, around, fov);
      var tmp_1;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_1 = $game._v;
      }
      tmp_1.kj_1.e14(0.0);
      return Unit_instance;
    };
  }
  function run$lambda_10($files) {
    return function (n, b) {
      var tmp0 = $files;
      var tmp2 = 'mesh/' + n + '.bin';
      // Inline function 'kotlin.js.unsafeCast' call
      // Inline function 'kotlin.collections.set' call
      var value = new Int8Array(b);
      tmp0.i3(tmp2, value);
      return Unit_instance;
    };
  }
  function run$fit($canvas, game) {
    var d = density();
    var tmp = get_window().innerWidth;
    var w = numberToInt(numberToDouble(isNumber(tmp) ? tmp : THROW_CCE()) * d);
    var tmp_0 = get_window().innerHeight;
    var h = numberToInt(numberToDouble(isNumber(tmp_0) ? tmp_0 : THROW_CCE()) * d);
    $canvas.width = w;
    $canvas.height = h;
    if (get_window().ui == null) {
      var tmp_1;
      if (game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp_1 = game._v;
      }
      tmp_1.kj_1.d14(w * 0.02, h * 0.09, w * 0.98, h * 0.86);
    }
    var tmp_2;
    if (game._v == null) {
      throwUninitializedPropertyAccessException('game');
    } else {
      tmp_2 = game._v;
    }
    tmp_2.kj_1.c14(w, h);
    if (get_window().ui != null) {
      get_window().ui.place();
    }
  }
  function run$lambda_11($canvas, $game) {
    return function () {
      run$fit($canvas, $game);
      return Unit_instance;
    };
  }
  function run$at($canvas, x) {
    var tmp = $canvas.width;
    var tmp_0 = numberToDouble(isNumber(tmp) ? tmp : THROW_CCE());
    var tmp_1 = get_window().innerWidth;
    var d = tmp_0 / numberToDouble(isNumber(tmp_1) ? tmp_1 : THROW_CCE());
    return numberToDouble(isNumber(x) ? x : THROW_CCE()) * d;
  }
  function run$lambda_12($id, $game, $canvas) {
    return function (e) {
      var tmp;
      if (get_window().PORTAL.held != true) {
        var tmp_0;
        if (!($id._v == null)) {
          $id._v = null;
          var tmp_1;
          if ($game._v == null) {
            throwUninitializedPropertyAccessException('game');
          } else {
            tmp_1 = $game._v;
          }
          tmp_1.bq();
          tmp_0 = Unit_instance;
        } else if (e.button == 0 || e.pointerType != 'mouse') {
          if (get_window().ui != null) {
            get_window().ui.wake();
          }
          $id._v = e.pointerId;
          try {
            $canvas.setPointerCapture(e.pointerId);
          } catch ($p) {
            if ($p instanceof Error) {
              var _unused_var__etf5q3 = $p;
            } else {
              throw $p;
            }
          }
          var tmp_2;
          if ($game._v == null) {
            throwUninitializedPropertyAccessException('game');
          } else {
            tmp_2 = $game._v;
          }
          tmp_2.hr(run$at($canvas, e.clientX), run$at($canvas, e.clientY));
          tmp_0 = Unit_instance;
        }
        tmp = tmp_0;
      }
      return Unit_instance;
    };
  }
  function run$lambda_13($id, $game, $canvas) {
    return function (e) {
      var tmp;
      if (e.pointerId == $id._v) {
        var tmp_0;
        if ($game._v == null) {
          throwUninitializedPropertyAccessException('game');
        } else {
          tmp_0 = $game._v;
        }
        tmp_0.jr(run$at($canvas, e.clientX), run$at($canvas, e.clientY));
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function run$lambda_14($id, $game, $canvas) {
    return function (e) {
      var tmp;
      if (e.pointerId == $id._v) {
        $id._v = null;
        var tmp_0;
        if ($game._v == null) {
          throwUninitializedPropertyAccessException('game');
        } else {
          tmp_0 = $game._v;
        }
        tmp_0.jr(run$at($canvas, e.clientX), run$at($canvas, e.clientY));
        var tmp_1;
        if ($game._v == null) {
          throwUninitializedPropertyAccessException('game');
        } else {
          tmp_1 = $game._v;
        }
        tmp_1.kr();
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function run$lambda_15($id, $game) {
    return function (e) {
      var tmp;
      if (e.pointerId == $id._v) {
        $id._v = null;
        var tmp_0;
        if ($game._v == null) {
          throwUninitializedPropertyAccessException('game');
        } else {
          tmp_0 = $game._v;
        }
        tmp_0.bq();
        tmp = Unit_instance;
      }
      return Unit_instance;
    };
  }
  function run$lambda_16($game) {
    return function (n, dt) {
      // Inline function 'kotlin.repeat' call
      var inductionVariable = 0;
      if (inductionVariable < n)
        do {
          var index = inductionVariable;
          inductionVariable = inductionVariable + 1 | 0;
          var tmp;
          if ($game._v == null) {
            throwUninitializedPropertyAccessException('game');
          } else {
            tmp = $game._v;
          }
          tmp.kj_1.e14(dt);
        }
         while (inductionVariable < n);
      return Unit_instance;
    };
  }
  function run$loop(last, game, t) {
    get_window().requestAnimationFrame(run$loop$ref(last, game));
    if (get_window().PORTAL.held == true) {
      last._v = 0.0;
      return Unit_instance;
    }
    if (get_soft() && t - last._v < 80)
      return Unit_instance;
    var dt = last._v === 0.0 ? 1 / 60.0 : (t - last._v) / 1000;
    last._v = t;
    if (!get_soft()) {
      Ease_instance.q17(dt);
    }
    var tmp;
    if (game._v == null) {
      throwUninitializedPropertyAccessException('game');
    } else {
      tmp = game._v;
    }
    tmp.kj_1.e14(dt);
  }
  function run$lambda_17($game) {
    return function (m, n) {
      var tmp;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp = $game._v;
      }
      var tmp_0 = tmp;
      // Inline function 'kotlin.text.uppercase' call
      // Inline function 'kotlin.js.asDynamic' call
      var tmp$ret$0 = m.toUpperCase();
      tmp_0.br(valueOf_0(tmp$ret$0), n);
      return Unit_instance;
    };
  }
  function run$lambda_18($game) {
    return function (on) {
      var tmp;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp = $game._v;
      }
      tmp.nk_1 = on;
      return Unit_instance;
    };
  }
  function run$lambda_19($game) {
    return function (on) {
      var tmp;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp = $game._v;
      }
      tmp.ok_1 = on;
      return Unit_instance;
    };
  }
  function run$lambda_20($game) {
    return function (t) {
      var tmp;
      if ($game._v == null) {
        throwUninitializedPropertyAccessException('game');
      } else {
        tmp = $game._v;
      }
      tmp.pk_1 = t;
      return Unit_instance;
    };
  }
  var properties_initialized_Main_kt_gqj46d;
  function _init_properties_Main_kt__xi25uv() {
    if (!properties_initialized_Main_kt_gqj46d) {
      properties_initialized_Main_kt_gqj46d = true;
      window_0 = window;
      document_0 = document;
      soft$delegate = lazy(soft$delegate$lambda);
      feasts$delegate = lazy(feasts$delegate$lambda);
    }
  }
  function mainWrapper() {
    main();
  }
  function Mesh(vao, buffers) {
    this.s17_1 = vao;
    this.t17_1 = buffers;
  }
  function compile($this, type, src) {
    var s = $this.u17_1.createShader(type);
    $this.u17_1.shaderSource(s, src);
    $this.u17_1.compileShader(s);
    if (!$this.u17_1.getShaderParameter(s, $this.u17_1.COMPILE_STATUS)) {
      // Inline function 'kotlin.error' call
      var message = 'shader: ' + $this.u17_1.getShaderInfoLog(s);
      throw IllegalStateException_init_$Create$_0(toString_1(message));
    }
    return s;
  }
  function slots($this) {
    var inductionVariable = 4;
    if (inductionVariable <= 7)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        $this.u17_1.enableVertexAttribArray(i);
        $this.u17_1.vertexAttribDivisor(i, 1);
      }
       while (inductionVariable <= 7);
  }
  function point_0($this, o) {
    $this.u17_1.bindBuffer($this.u17_1.ARRAY_BUFFER, $this.z17_1);
    var inductionVariable = 0;
    if (inductionVariable <= 3)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        $this.u17_1.vertexAttribPointer(4 + i | 0, 4, $this.u17_1.FLOAT, false, 64, o + imul(16, i) | 0);
      }
       while (inductionVariable <= 3);
  }
  function switch_0($this, what, on) {
    if (on)
      $this.u17_1.enable(what);
    else
      $this.u17_1.disable(what);
  }
  function WebGpu(gl, glyphs) {
    this.u17_1 = gl;
    this.v17_1 = glyphs;
    this.w17_1 = ArrayList_init_$Create$();
    this.x17_1 = ArrayList_init_$Create$();
    this.y17_1 = ArrayList_init_$Create$();
    this.z17_1 = this.u17_1.createBuffer();
    this.a18_1 = 0;
    this.b18_1 = 1.0;
    this.c18_1 = null;
    this.d18_1 = null;
    this.e18_1 = 0;
    this.f18_1 = this.u17_1.createTexture();
    this.u17_1.bindTexture(this.u17_1.TEXTURE_2D, this.f18_1);
    this.u17_1.pixelStorei(this.u17_1.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    this.u17_1.texImage2D(this.u17_1.TEXTURE_2D, 0, this.u17_1.RGBA, this.u17_1.RGBA, this.u17_1.UNSIGNED_BYTE, this.v17_1);
    this.u17_1.pixelStorei(this.u17_1.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    this.u17_1.generateMipmap(this.u17_1.TEXTURE_2D);
    this.u17_1.texParameteri(this.u17_1.TEXTURE_2D, this.u17_1.TEXTURE_MIN_FILTER, this.u17_1.LINEAR_MIPMAP_LINEAR);
    this.u17_1.texParameteri(this.u17_1.TEXTURE_2D, this.u17_1.TEXTURE_MAG_FILTER, this.u17_1.LINEAR);
  }
  protoOf(WebGpu).nz = function (vs, fs) {
    var p = this.u17_1.createProgram();
    this.u17_1.attachShader(p, compile(this, this.u17_1.VERTEX_SHADER, vs));
    this.u17_1.attachShader(p, compile(this, this.u17_1.FRAGMENT_SHADER, fs));
    this.u17_1.linkProgram(p);
    if (!this.u17_1.getProgramParameter(p, this.u17_1.LINK_STATUS)) {
      // Inline function 'kotlin.error' call
      var message = 'link: ' + this.u17_1.getProgramInfoLog(p);
      throw IllegalStateException_init_$Create$_0(toString_1(message));
    }
    this.w17_1.e(p);
    return this.w17_1.i() - 1 | 0;
  };
  protoOf(WebGpu).pz = function (program) {
    this.u17_1.useProgram(this.w17_1.n(program));
  };
  protoOf(WebGpu).qz = function (program, name) {
    var tmp0_elvis_lhs = this.u17_1.getUniformLocation(this.w17_1.n(program), name);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return -1;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var u = tmp;
    this.x17_1.e(u);
    return this.x17_1.i() - 1 | 0;
  };
  protoOf(WebGpu).o11 = function (u, m) {
    if (u >= 0) {
      this.u17_1.uniformMatrix4fv(this.x17_1.n(u), false, m);
    }
  };
  protoOf(WebGpu).p11 = function (u, x) {
    if (u >= 0) {
      this.u17_1.uniform1f(this.x17_1.n(u), x);
    }
  };
  protoOf(WebGpu).n11 = function (u, x, y, z) {
    if (u >= 0) {
      this.u17_1.uniform3f(this.x17_1.n(u), x, y, z);
    }
  };
  protoOf(WebGpu).q11 = function (u, x, y, z, w) {
    if (u >= 0) {
      this.u17_1.uniform4f(this.x17_1.n(u), x, y, z, w);
    }
  };
  protoOf(WebGpu).r11 = function (u, unit) {
    if (u >= 0) {
      this.u17_1.uniform1i(this.x17_1.n(u), unit);
    }
  };
  protoOf(WebGpu).wz = function (data, vertexAt, vertexBytes, indexAt, indexBytes) {
    var v = this.u17_1.createVertexArray();
    this.u17_1.bindVertexArray(v);
    var a = this.u17_1.createBuffer();
    var b = this.u17_1.createBuffer();
    var d = data;
    this.u17_1.bindBuffer(this.u17_1.ARRAY_BUFFER, a);
    this.u17_1.bufferData(this.u17_1.ARRAY_BUFFER, d.subarray(vertexAt, vertexAt + vertexBytes | 0), this.u17_1.STATIC_DRAW);
    this.u17_1.bindBuffer(this.u17_1.ELEMENT_ARRAY_BUFFER, b);
    this.u17_1.bufferData(this.u17_1.ELEMENT_ARRAY_BUFFER, d.subarray(indexAt, indexAt + indexBytes | 0), this.u17_1.STATIC_DRAW);
    this.u17_1.enableVertexAttribArray(0);
    this.u17_1.vertexAttribPointer(0, 3, this.u17_1.FLOAT, false, 24, 0);
    this.u17_1.enableVertexAttribArray(1);
    this.u17_1.vertexAttribPointer(1, 4, this.u17_1.BYTE, true, 24, 12);
    var inductionVariable = 0;
    if (inductionVariable <= 1)
      do {
        var i = inductionVariable;
        inductionVariable = inductionVariable + 1 | 0;
        this.u17_1.enableVertexAttribArray(2 + i | 0);
        this.u17_1.vertexAttribPointer(2 + i | 0, 4, this.u17_1.UNSIGNED_BYTE, true, 24, 16 + imul(4, i) | 0);
      }
       while (inductionVariable <= 1);
    slots(this);
    point_0(this, 0);
    this.u17_1.bindVertexArray(null);
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = [a, b];
    this.y17_1.e(new Mesh(v, tmp$ret$0));
    return this.y17_1.i() - 1 | 0;
  };
  protoOf(WebGpu).m13 = function () {
    var v = this.u17_1.createVertexArray();
    this.u17_1.bindVertexArray(v);
    var a = this.u17_1.createBuffer();
    this.u17_1.bindBuffer(this.u17_1.ARRAY_BUFFER, a);
    var tmp = this.u17_1.ARRAY_BUFFER;
    // Inline function 'kotlin.floatArrayOf' call
    var tmp$ret$0 = new Float32Array([-1.0, -1.0, 1.0, -1.0, -1.0, 1.0, 1.0, 1.0]);
    this.u17_1.bufferData(tmp, tmp$ret$0, this.u17_1.STATIC_DRAW);
    this.u17_1.enableVertexAttribArray(0);
    this.u17_1.vertexAttribPointer(0, 2, this.u17_1.FLOAT, false, 0, 0);
    slots(this);
    point_0(this, 0);
    this.u17_1.bindVertexArray(null);
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$1 = [a];
    this.y17_1.e(new Mesh(v, tmp$ret$1));
    return this.y17_1.i() - 1 | 0;
  };
  protoOf(WebGpu).yz = function (mesh) {
    var tmp0_elvis_lhs = this.y17_1.n(mesh);
    var tmp;
    if (tmp0_elvis_lhs == null) {
      return Unit_instance;
    } else {
      tmp = tmp0_elvis_lhs;
    }
    var m = tmp;
    this.u17_1.deleteVertexArray(m.s17_1);
    var indexedObject = m.t17_1;
    var inductionVariable = 0;
    var last = indexedObject.length;
    while (inductionVariable < last) {
      var b = indexedObject[inductionVariable];
      inductionVariable = inductionVariable + 1 | 0;
      this.u17_1.deleteBuffer(b);
    }
    this.y17_1.q3(mesh, null);
  };
  protoOf(WebGpu).k11 = function (data, floats) {
    this.u17_1.bindBuffer(this.u17_1.ARRAY_BUFFER, this.z17_1);
    if (imul(floats, 4) > this.a18_1)
      this.a18_1 = imul(floats, 6);
    this.u17_1.bufferData(this.u17_1.ARRAY_BUFFER, this.a18_1, this.u17_1.STREAM_DRAW);
    if (floats > 0) {
      this.u17_1.bufferSubData(this.u17_1.ARRAY_BUFFER, 0, data, 0, floats);
    }
  };
  protoOf(WebGpu).w11 = function (mesh, indices) {
    this.u17_1.bindVertexArray(ensureNotNull(this.y17_1.n(mesh)).s17_1);
    this.u17_1.drawElementsInstanced(this.u17_1.TRIANGLES, indices, this.u17_1.UNSIGNED_SHORT, 0, 1);
  };
  protoOf(WebGpu).l11 = function (mesh, indices, byteOffset, count) {
    this.u17_1.bindVertexArray(ensureNotNull(this.y17_1.n(mesh)).s17_1);
    point_0(this, byteOffset);
    this.u17_1.drawElementsInstanced(this.u17_1.TRIANGLES, indices, this.u17_1.UNSIGNED_SHORT, 0, count);
  };
  protoOf(WebGpu).m11 = function (mesh, byteOffset, count) {
    this.u17_1.bindVertexArray(ensureNotNull(this.y17_1.n(mesh)).s17_1);
    point_0(this, byteOffset);
    this.u17_1.drawArraysInstanced(this.u17_1.TRIANGLE_STRIP, 0, 4, count);
  };
  protoOf(WebGpu).s13 = function (size) {
    this.e18_1 = size;
    this.c18_1 = this.u17_1.createTexture();
    this.u17_1.bindTexture(this.u17_1.TEXTURE_2D, this.c18_1);
    this.u17_1.texStorage2D(this.u17_1.TEXTURE_2D, 1, this.u17_1.DEPTH_COMPONENT24, size, size);
    this.u17_1.texParameteri(this.u17_1.TEXTURE_2D, this.u17_1.TEXTURE_MIN_FILTER, this.u17_1.LINEAR);
    this.u17_1.texParameteri(this.u17_1.TEXTURE_2D, this.u17_1.TEXTURE_MAG_FILTER, this.u17_1.LINEAR);
    this.u17_1.texParameteri(this.u17_1.TEXTURE_2D, this.u17_1.TEXTURE_WRAP_S, this.u17_1.CLAMP_TO_EDGE);
    this.u17_1.texParameteri(this.u17_1.TEXTURE_2D, this.u17_1.TEXTURE_WRAP_T, this.u17_1.CLAMP_TO_EDGE);
    this.u17_1.texParameteri(this.u17_1.TEXTURE_2D, this.u17_1.TEXTURE_COMPARE_MODE, this.u17_1.COMPARE_REF_TO_TEXTURE);
    this.u17_1.texParameteri(this.u17_1.TEXTURE_2D, this.u17_1.TEXTURE_COMPARE_FUNC, this.u17_1.LEQUAL);
    this.d18_1 = this.u17_1.createFramebuffer();
    this.u17_1.bindFramebuffer(this.u17_1.FRAMEBUFFER, this.d18_1);
    this.u17_1.framebufferTexture2D(this.u17_1.FRAMEBUFFER, this.u17_1.DEPTH_ATTACHMENT, this.u17_1.TEXTURE_2D, this.c18_1, 0);
    // Inline function 'kotlin.arrayOf' call
    // Inline function 'kotlin.js.unsafeCast' call
    // Inline function 'kotlin.js.asDynamic' call
    var tmp$ret$0 = [this.u17_1.NONE];
    this.u17_1.drawBuffers(tmp$ret$0);
    this.u17_1.readBuffer(this.u17_1.NONE);
    this.u17_1.bindFramebuffer(this.u17_1.FRAMEBUFFER, null);
  };
  protoOf(WebGpu).s11 = function () {
    this.u17_1.activeTexture(this.u17_1.TEXTURE0);
    this.u17_1.bindTexture(this.u17_1.TEXTURE_2D, null);
    this.u17_1.bindFramebuffer(this.u17_1.FRAMEBUFFER, this.d18_1);
    this.u17_1.viewport(0, 0, this.e18_1, this.e18_1);
    this.u17_1.depthMask(true);
    this.u17_1.clear(this.u17_1.DEPTH_BUFFER_BIT);
  };
  protoOf(WebGpu).u11 = function (width, height, r, g, b) {
    this.u17_1.bindFramebuffer(this.u17_1.FRAMEBUFFER, null);
    this.u17_1.viewport(0, 0, width, height);
    this.u17_1.depthMask(true);
    if (this.b18_1 < 1.0)
      this.u17_1.clearColor(0.0, 0.0, 0.0, 0.0);
    else
      this.u17_1.clearColor(r, g, b, 1.0);
    this.u17_1.clear(16640);
  };
  protoOf(WebGpu).t11 = function (depthTest, depthWrite, blend, cull) {
    switch_0(this, this.u17_1.DEPTH_TEST, depthTest);
    this.u17_1.depthMask(depthWrite);
    switch_0(this, this.u17_1.BLEND, !blend.equals(Blend_NONE_getInstance()));
    this.u17_1.blendFuncSeparate(blend.equals(Blend_PREMULTIPLIED_getInstance()) ? this.u17_1.ONE : this.u17_1.SRC_ALPHA, this.u17_1.ONE_MINUS_SRC_ALPHA, this.u17_1.ONE, this.u17_1.ONE_MINUS_SRC_ALPHA);
    switch_0(this, this.u17_1.CULL_FACE, !cull.equals(Cull_NONE_getInstance()));
    this.u17_1.cullFace(cull.equals(Cull_FRONT_getInstance()) ? this.u17_1.FRONT : this.u17_1.BACK);
  };
  protoOf(WebGpu).v11 = function () {
    this.u17_1.activeTexture(this.u17_1.TEXTURE0);
    this.u17_1.bindTexture(this.u17_1.TEXTURE_2D, this.c18_1);
  };
  protoOf(WebGpu).x11 = function () {
    this.u17_1.activeTexture(this.u17_1.TEXTURE0);
    this.u17_1.bindTexture(this.u17_1.TEXTURE_2D, this.f18_1);
  };
  //region block: post-declaration
  protoOf(InternalHashMap).n4 = containsAllEntries;
  protoOf(ValueTimeMark).fb = compareTo;
  //endregion
  //region block: init
  Companion_instance_0 = new Companion_0();
  DoubleCompanionObject_instance = new DoubleCompanionObject();
  Unit_instance = new Unit();
  Companion_instance_3 = new Companion_3();
  DateNowTimeSource_instance = new DateNowTimeSource();
  Companion_instance_5 = new Companion_5();
  Companion_instance_6 = new Companion_6();
  Companion_instance_7 = new Companion_7();
  EmptyIterator_instance = new EmptyIterator();
  Companion_instance_11 = new Companion_11();
  State_instance = new State();
  Monotonic_instance = new Monotonic();
  UNINITIALIZED_VALUE_instance = new UNINITIALIZED_VALUE();
  Bots_instance = new Bots();
  Companion_instance_13 = new Companion_13();
  Companion_instance_14 = new Companion_14();
  Companion_instance_16 = new Companion_16();
  Glyphs_instance = new Glyphs();
  Companion_instance_17 = new Companion_17();
  M4_instance = new M4();
  Shaders_instance = new Shaders();
  Pack_instance = new Pack();
  Companion_instance_21 = new Companion_21();
  Ease_instance = new Ease();
  //endregion
  mainWrapper();
  return _;
}));

