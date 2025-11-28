import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:cached_network_image/cached_network_image.dart';
import '../../../core/theme/app_theme.dart';
import '../../../data/models/package_model.dart';
import '../providers/my_box_provider.dart';
import 'package:intl/intl.dart';

class PackageDetailsScreen extends StatefulWidget {
  final String packageId;

  const PackageDetailsScreen({
    super.key,
    required this.packageId,
  });

  @override
  State<PackageDetailsScreen> createState() => _PackageDetailsScreenState();
}

class _PackageDetailsScreenState extends State<PackageDetailsScreen> {
  PackageModel? _package;
  bool _isLoading = true;

  @override
  void initState() {
    super.initState();
    _loadPackage();
  }

  Future<void> _loadPackage() async {
    final provider = Provider.of<MyBoxProvider>(context, listen: false);
    await provider.loadPackages();
    final package = provider.packages.firstWhere(
      (p) => p.id == widget.packageId,
      orElse: () => throw Exception('Package not found'),
    );
    setState(() {
      _package = package;
      _isLoading = false;
    });
  }

  Future<void> _showPictureRequestDialog() async {
    final confirmed = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Request Picture'),
        content: const Text(
          'Are you sure you want to request a picture for this package?',
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context, false),
            child: const Text('Cancel'),
          ),
          ElevatedButton(
            onPressed: () => Navigator.pop(context, true),
            child: const Text('Confirm'),
          ),
        ],
      ),
    );

    if (confirmed == true && mounted) {
      final provider = Provider.of<MyBoxProvider>(context, listen: false);
      final success = await provider.requestPicture(widget.packageId);

      if (mounted) {
        if (success) {
          ScaffoldMessenger.of(context).showSnackBar(
            const SnackBar(
              content: Text('Picture request sent successfully!'),
              backgroundColor: AppTheme.success,
            ),
          );
          _loadPackage();
        } else {
          ScaffoldMessenger.of(context).showSnackBar(
            const SnackBar(
              content: Text('Failed to send picture request'),
              backgroundColor: AppTheme.error,
            ),
          );
        }
      }
    }
  }

  Future<void> _showCountRequestDialog() async {
    final confirmed = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('Request Count'),
        content: const Text(
          'Are you sure you want to request a count for this package?',
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context, false),
            child: const Text('Cancel'),
          ),
          ElevatedButton(
            onPressed: () => Navigator.pop(context, true),
            child: const Text('Confirm'),
          ),
        ],
      ),
    );

    if (confirmed == true && mounted) {
      final provider = Provider.of<MyBoxProvider>(context, listen: false);
      final success = await provider.requestCount(widget.packageId);

      if (mounted) {
        if (success) {
          ScaffoldMessenger.of(context).showSnackBar(
            const SnackBar(
              content: Text('Count request sent successfully!'),
              backgroundColor: AppTheme.success,
            ),
          );
          _loadPackage();
        } else {
          ScaffoldMessenger.of(context).showSnackBar(
            const SnackBar(
              content: Text('Failed to send count request'),
              backgroundColor: AppTheme.error,
            ),
          );
        }
      }
    }
  }

  @override
  Widget build(BuildContext context) {
    if (_isLoading) {
      return Scaffold(
        appBar: AppBar(title: const Text('Package Details')),
        body: const Center(child: CircularProgressIndicator()),
      );
    }

    if (_package == null) {
      return Scaffold(
        appBar: AppBar(title: const Text('Package Details')),
        body: const Center(child: Text('Package not found')),
      );
    }

    final package = _package!;

    return Scaffold(
      appBar: AppBar(
        title: const Text('Package Details'),
      ),
      body: SingleChildScrollView(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            // Package Image
            Container(
              height: 300,
              width: double.infinity,
              color: AppTheme.lightGray,
              child: CachedNetworkImage(
                imageUrl: package.imageUrl,
                fit: BoxFit.cover,
                placeholder: (context, url) => const Center(
                  child: CircularProgressIndicator(),
                ),
                errorWidget: (context, url, error) => const Center(
                  child: Icon(Icons.image_not_supported, size: 60),
                ),
              ),
            ),
            Padding(
              padding: const EdgeInsets.all(24),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  // Status Badge
                  Container(
                    padding: const EdgeInsets.symmetric(
                      horizontal: 12,
                      vertical: 8,
                    ),
                    decoration: BoxDecoration(
                      color: _getStatusColor(package.status).withOpacity(0.1),
                      borderRadius: BorderRadius.circular(12),
                    ),
                    child: Text(
                      package.statusText,
                      style: TextStyle(
                        color: _getStatusColor(package.status),
                        fontWeight: FontWeight.bold,
                        fontSize: 14,
                      ),
                    ),
                  ),
                  const SizedBox(height: 24),
                  // Dimensions
                  _DetailRow(
                    icon: Icons.straighten,
                    label: 'Dimensions',
                    value: package.dimensions,
                  ),
                  const SizedBox(height: 16),
                  // Weight
                  _DetailRow(
                    icon: Icons.scale,
                    label: 'Weight',
                    value: package.weightText,
                  ),
                  const SizedBox(height: 16),
                  // Estimated Shipping Cost
                  _DetailRow(
                    icon: Icons.attach_money,
                    label: 'Estimated Shipping Cost',
                    value: '\$${package.estimatedShippingCost.toStringAsFixed(2)}',
                  ),
                  const SizedBox(height: 16),
                  // Created Date
                  _DetailRow(
                    icon: Icons.calendar_today,
                    label: 'Created',
                    value: DateFormat('MMM dd, yyyy').format(package.createdAt),
                  ),
                  const SizedBox(height: 32),
                  // Action Buttons
                  Row(
                    children: [
                      Expanded(
                        child: OutlinedButton.icon(
                          onPressed: _showPictureRequestDialog,
                          icon: const Icon(Icons.camera_alt),
                          label: const Text('Picture Request'),
                          style: OutlinedButton.styleFrom(
                            padding: const EdgeInsets.symmetric(vertical: 16),
                            shape: RoundedRectangleBorder(
                              borderRadius: BorderRadius.circular(12),
                            ),
                          ),
                        ),
                      ),
                      const SizedBox(width: 12),
                      Expanded(
                        child: OutlinedButton.icon(
                          onPressed: _showCountRequestDialog,
                          icon: const Icon(Icons.numbers),
                          label: const Text('Count Request'),
                          style: OutlinedButton.styleFrom(
                            padding: const EdgeInsets.symmetric(vertical: 16),
                            shape: RoundedRectangleBorder(
                              borderRadius: BorderRadius.circular(12),
                            ),
                          ),
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Color _getStatusColor(PackageStatus status) {
    switch (status) {
      case PackageStatus.readyToShip:
        return AppTheme.info;
      case PackageStatus.inTransit:
        return AppTheme.warning;
      case PackageStatus.delivered:
        return AppTheme.success;
      case PackageStatus.pictureRequested:
      case PackageStatus.countRequested:
        return AppTheme.primaryBlue;
    }
  }
}

class _DetailRow extends StatelessWidget {
  final IconData icon;
  final String label;
  final String value;

  const _DetailRow({
    required this.icon,
    required this.label,
    required this.value,
  });

  @override
  Widget build(BuildContext context) {
    return Row(
      children: [
        Icon(icon, color: AppTheme.primaryBlue, size: 24),
        const SizedBox(width: 12),
        Expanded(
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                label,
                style: Theme.of(context).textTheme.bodySmall?.copyWith(
                      color: AppTheme.gray,
                    ),
              ),
              const SizedBox(height: 4),
              Text(
                value,
                style: Theme.of(context).textTheme.titleMedium?.copyWith(
                      fontWeight: FontWeight.bold,
                    ),
              ),
            ],
          ),
        ),
      ],
    );
  }
}

