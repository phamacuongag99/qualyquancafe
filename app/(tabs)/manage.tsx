import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import * as ImagePicker from 'expo-image-picker';
import { Image } from 'expo-image';
import { useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CategoryBar } from '@/components/CategoryBar';
import { FormModal } from '@/components/FormModal';
import { PriceInput } from '@/components/PriceInput';
import { BorderRadius, Colors, FontSize, Spacing } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import type { Product } from '@/types';
import { formatVNDCurrency } from '@/utils/currency';

export default function ManageScreen() {
  const {
    categories,
    products,
    isLoading,
    addCategory,
    updateCategory,
    deleteCategory,
    addProduct,
    updateProduct,
    deleteProduct,
  } = useApp();

  const [categoryModal, setCategoryModal] = useState(false);
  const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null);
  const [categoryName, setCategoryName] = useState('');

  const [productModal, setProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [productName, setProductName] = useState('');
  const [productPrice, setProductPrice] = useState(0);
  const [productCategoryId, setProductCategoryId] = useState<string | null>(null);
  const [productImage, setProductImage] = useState<string | undefined>();

  const [filterCategory, setFilterCategory] = useState<string | null>(null);

  const openAddCategory = () => {
    setEditingCategoryId(null);
    setCategoryName('');
    setCategoryModal(true);
  };

  const openEditCategory = (id: string, name: string) => {
    setEditingCategoryId(id);
    setCategoryName(name);
    setCategoryModal(true);
  };

  const saveCategory = () => {
    const name = categoryName.trim();
    if (!name) {
      Alert.alert('Lỗi', 'Vui lòng nhập tên danh mục');
      return;
    }
    if (editingCategoryId) {
      updateCategory(editingCategoryId, name);
    } else {
      addCategory(name);
    }
    setCategoryModal(false);
  };

  const confirmDeleteCategory = (id: string, name: string) => {
    Alert.alert('Xóa danh mục', `Xóa "${name}" và tất cả sản phẩm thuộc danh mục?`, [
      { text: 'Hủy', style: 'cancel' },
      { text: 'Xóa', style: 'destructive', onPress: () => deleteCategory(id) },
    ]);
  };

  const openAddProduct = () => {
    setEditingProduct(null);
    setProductName('');
    setProductPrice(0);
    setProductCategoryId(categories[0]?.id ?? null);
    setProductImage(undefined);
    setProductModal(true);
  };

  const openEditProduct = (product: Product) => {
    setEditingProduct(product);
    setProductName(product.name);
    setProductPrice(product.price);
    setProductCategoryId(product.categoryId);
    setProductImage(product.imageUri);
    setProductModal(true);
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });
    if (!result.canceled && result.assets[0]) {
      setProductImage(result.assets[0].uri);
    }
  };

  const saveProduct = () => {
    const name = productName.trim();
    if (!name) {
      Alert.alert('Lỗi', 'Vui lòng nhập tên sản phẩm');
      return;
    }
    if (productPrice <= 0) {
      Alert.alert('Lỗi', 'Vui lòng nhập giá sản phẩm');
      return;
    }
    if (!productCategoryId) {
      Alert.alert('Lỗi', 'Vui lòng chọn danh mục');
      return;
    }
    const data = {
      name,
      price: productPrice,
      categoryId: productCategoryId,
      imageUri: productImage,
    };
    if (editingProduct) {
      updateProduct(editingProduct.id, data);
    } else {
      addProduct(data);
    }
    setProductModal(false);
  };

  const confirmDeleteProduct = (product: Product) => {
    Alert.alert('Xóa sản phẩm', `Xóa "${product.name}"?`, [
      { text: 'Hủy', style: 'cancel' },
      { text: 'Xóa', style: 'destructive', onPress: () => deleteProduct(product.id) },
    ]);
  };

  const filteredProducts = filterCategory
    ? products.filter((p) => p.categoryId === filterCategory)
    : products;

  const getCategoryName = (id: string) =>
    categories.find((c) => c.id === id)?.name ?? '';

  if (isLoading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.title}>Quản lý</Text>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Danh mục</Text>
            <TouchableOpacity style={styles.addBtn} onPress={openAddCategory} activeOpacity={0.7}>
              <MaterialIcons name="add" size={22} color="#FFFFFF" />
              <Text style={styles.addBtnText}>Thêm</Text>
            </TouchableOpacity>
          </View>
          {[...categories]
            .sort((a, b) => a.order - b.order)
            .map((cat) => (
              <View key={cat.id} style={styles.listItem}>
                <Text style={styles.listItemText}>{cat.name}</Text>
                <View style={styles.listItemActions}>
                  <TouchableOpacity onPress={() => openEditCategory(cat.id, cat.name)}>
                    <MaterialIcons name="edit" size={24} color={Colors.secondary} />
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => confirmDeleteCategory(cat.id, cat.name)}>
                    <MaterialIcons name="delete" size={24} color={Colors.danger} />
                  </TouchableOpacity>
                </View>
              </View>
            ))}
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Sản phẩm</Text>
            <TouchableOpacity style={styles.addBtn} onPress={openAddProduct} activeOpacity={0.7}>
              <MaterialIcons name="add" size={22} color="#FFFFFF" />
              <Text style={styles.addBtnText}>Thêm</Text>
            </TouchableOpacity>
          </View>
          <CategoryBar
            categories={categories}
            selectedId={filterCategory}
            onSelect={setFilterCategory}
          />
          {filteredProducts.map((product) => (
            <View key={product.id} style={styles.productItem}>
              {product.imageUri ? (
                <Image source={{ uri: product.imageUri }} style={styles.productThumb} />
              ) : (
                <View style={styles.productThumbPlaceholder}>
                  <MaterialIcons name="local-cafe" size={24} color={Colors.accent} />
                </View>
              )}
              <View style={styles.productInfo}>
                <Text style={styles.productName}>{product.name}</Text>
                <Text style={styles.productMeta}>
                  {getCategoryName(product.categoryId)} · {formatVNDCurrency(product.price)}
                </Text>
              </View>
              <View style={styles.listItemActions}>
                <TouchableOpacity onPress={() => openEditProduct(product)}>
                  <MaterialIcons name="edit" size={24} color={Colors.secondary} />
                </TouchableOpacity>
                <TouchableOpacity onPress={() => confirmDeleteProduct(product)}>
                  <MaterialIcons name="delete" size={24} color={Colors.danger} />
                </TouchableOpacity>
              </View>
            </View>
          ))}
          {filteredProducts.length === 0 && (
            <Text style={styles.emptyText}>Chưa có sản phẩm nào.</Text>
          )}
        </View>
      </ScrollView>

      <FormModal
        visible={categoryModal}
        title={editingCategoryId ? 'Sửa danh mục' : 'Thêm danh mục'}
        onClose={() => setCategoryModal(false)}
        onSave={saveCategory}
      >
        <Text style={styles.fieldLabel}>Tên danh mục</Text>
        <TextInput
          style={styles.textInput}
          value={categoryName}
          onChangeText={setCategoryName}
          placeholder="VD: Coffee, Trà sữa..."
          placeholderTextColor={Colors.textLight}
          autoFocus
        />
      </FormModal>

      <FormModal
        visible={productModal}
        title={editingProduct ? 'Sửa sản phẩm' : 'Thêm sản phẩm'}
        onClose={() => setProductModal(false)}
        onSave={saveProduct}
      >
        <Text style={styles.fieldLabel}>Tên sản phẩm</Text>
        <TextInput
          style={styles.textInput}
          value={productName}
          onChangeText={setProductName}
          placeholder="VD: Latte, Trà sữa trân châu..."
          placeholderTextColor={Colors.textLight}
        />

        <PriceInput value={productPrice} onChangeValue={setProductPrice} />

        <Text style={styles.fieldLabel}>Danh mục</Text>
        <View style={styles.categoryPicker}>
          {[...categories]
            .sort((a, b) => a.order - b.order)
            .map((cat) => (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.categoryOption,
                  productCategoryId === cat.id && styles.categoryOptionActive,
                ]}
                onPress={() => setProductCategoryId(cat.id)}
              >
                <Text
                  style={[
                    styles.categoryOptionText,
                    productCategoryId === cat.id && styles.categoryOptionTextActive,
                  ]}
                >
                  {cat.name}
                </Text>
              </TouchableOpacity>
            ))}
        </View>

        <Text style={styles.fieldLabel}>Hình ảnh (tùy chọn)</Text>
        <TouchableOpacity style={styles.imagePicker} onPress={pickImage} activeOpacity={0.7}>
          {productImage ? (
            <Image source={{ uri: productImage }} style={styles.previewImage} />
          ) : (
            <View style={styles.imagePickerPlaceholder}>
              <MaterialIcons name="add-photo-alternate" size={32} color={Colors.accent} />
              <Text style={styles.imagePickerText}>Chọn ảnh</Text>
            </View>
          )}
        </TouchableOpacity>
      </FormModal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  loading: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.background,
  },
  scroll: {
    padding: Spacing.md,
    paddingBottom: Spacing.xl,
  },
  title: {
    fontSize: FontSize.title,
    fontWeight: '800',
    color: Colors.primary,
    marginBottom: Spacing.lg,
  },
  section: {
    marginBottom: Spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: FontSize.xl,
    fontWeight: '700',
    color: Colors.text,
  },
  addBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    gap: Spacing.xs,
    minHeight: 44,
  },
  addBtnText: {
    color: '#FFFFFF',
    fontSize: FontSize.md,
    fontWeight: '600',
  },
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  listItemText: {
    fontSize: FontSize.md,
    fontWeight: '600',
    color: Colors.text,
    flex: 1,
  },
  listItemActions: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  productItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.card,
    borderRadius: BorderRadius,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: Spacing.md,
  },
  productThumb: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius - 4,
  },
  productThumbPlaceholder: {
    width: 48,
    height: 48,
    borderRadius: BorderRadius - 4,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
  },
  productInfo: {
    flex: 1,
  },
  productName: {
    fontSize: FontSize.md,
    fontWeight: '600',
    color: Colors.text,
  },
  productMeta: {
    fontSize: FontSize.sm,
    color: Colors.textLight,
    marginTop: 2,
  },
  emptyText: {
    fontSize: FontSize.md,
    color: Colors.textLight,
    textAlign: 'center',
    paddingVertical: Spacing.lg,
  },
  fieldLabel: {
    fontSize: FontSize.md,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: Spacing.sm,
  },
  textInput: {
    backgroundColor: Colors.background,
    borderRadius: BorderRadius,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    fontSize: FontSize.md,
    color: Colors.text,
    marginBottom: Spacing.md,
  },
  categoryPicker: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.md,
  },
  categoryOption: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  categoryOptionActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  categoryOptionText: {
    fontSize: FontSize.md,
    color: Colors.text,
  },
  categoryOptionTextActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  imagePicker: {
    marginBottom: Spacing.md,
  },
  previewImage: {
    width: '100%',
    height: 160,
    borderRadius: BorderRadius,
  },
  imagePickerPlaceholder: {
    height: 120,
    borderRadius: BorderRadius,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
    borderStyle: 'dashed',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
  },
  imagePickerText: {
    fontSize: FontSize.md,
    color: Colors.textLight,
  },
});
